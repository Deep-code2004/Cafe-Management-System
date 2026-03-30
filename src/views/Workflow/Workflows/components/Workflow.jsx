import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getWorkflowById, editWorkflow, createWorkflow } from '../store';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Input, Label, Row } from 'reactstrap';
import { AsyncPaginate } from 'react-select-async-paginate';
import axios from '@service/axios';

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
// import '../../../../@core/scss/base/pages/app-workflow.scss';

import { CSS } from '@dnd-kit/utilities';
import { toast } from 'react-toastify';

function Workflow() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [asyncStages, setAsyncStages] = useState(null);
    // Mock data - intentionally unsorted or missing 1-based logic to test sorting
    const workflow = useSelector((state) => (id ? (state.workflow.selectedWorkflow ?? {}) : {}));

    const [workflowEdit, setWorkflowEdit] = useState({
        // uiId: '',
        id: '',
        name: '',
        stages: []
    });

    const generateUiId = (stageId, index) => `${stageId}__${index}`;

    useEffect(() => {
        if (!workflow || Object.keys(workflow).length === 0) return;

        setWorkflowEdit({
            id: workflow.id,
            name: workflow.workflowName ?? '',
            // stages: Array.isArray(workflow.stages) ? workflow.stages : []
            stages: Array.isArray(workflow.stages)
                ? workflow.stages.map((stage, index) => ({
                      ...stage
                      //   uiId: generateUiId(stage.stageId, index) // ✅ ADD THIS
                  }))
                : []
        });
    }, [workflow]);

    // console.log('WorkFlow ', workflow);

    // Handler for changes from the board
    // const handleStagesChange = (updatedStages) => {
    //     console.log('Updated Stages:', updatedStages);
    //     setWorkflowEdit(updatedStages);
    // };

    const handleAddStage = () => {
        if (!asyncStages) return;

        const check = workflowEdit.stages.map((stage) => stage.stageId == asyncStages.value);

        console.log('Check ', check);
        if (check.includes(true)) {
            toast.error('Stage Alreay in workflow');
            return;
        }

        setWorkflowEdit((prev) => {
            const newStage = {
                // uiId: generateUiId(asyncStages.value, prev.stages.length),
                stageId: asyncStages.value,
                stageName: asyncStages.label,
                stageLevel: prev.stages.length + 1
            };

            return {
                ...prev,
                stages: [...prev.stages, newStage]
            };
        });
    };
    const workFlowAdd = async () => {
        try {
            console.log('Workflow :', workflow);
            console.log('Workflow Edit:', workflowEdit);
            console.log('ID : ', id);

            if (workflowEdit.name === '') {
                toast.error('You must Enter the name');
                return;
            }

            if (workflowEdit.stages.length == 0) {
                toast.error('You can not store Workflow without no stages');
                return;
            }

            if (!id) {
                console.log('Whole Workflow', { id: workflow.uid, name: workflowEdit.name, stages: workflowEdit.stages });
                await dispatch(createWorkflow(workflowEdit))
                    .unwrap()
                    .then((res) => {
                        console.log('Response : ', res);
                        navigate('/workflow/get-workflow');
                    })
                    .catch((err) => {
                        // setLoading(false);
                    });
            } else {
                console.log('Edit ');
                await dispatch(editWorkflow(workflowEdit))
                    .unwrap()
                    .then((res) => {
                        navigate('/workflow/get-workflow');
                    })
                    .catch((err) => {
                        // setLoading(false);
                    });
            }
        } catch (error) {
            // setLoading(false);
            console.log(error, 'err');
        }
    };

    const StageOptions = async (search, loadedOptions, { page }) => {
        const limit = 10;
        const skip = page * limit;

        const res = await axios.get(`/get-all-stages`, {
            params: {
                stageName: search,
                limit,
                offset: skip
            },
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = res.data;
        console.log('Data', data);
        const stagesData = data.stages.map((stage) => ({ value: stage.id, label: stage.stageName }));
        console.log('New Stages :', stagesData);

        return {
            options: stagesData,
            hasMore: skip + limit < data.total,
            additional: {
                page: page + 1
            }
        };
    };

    useEffect(() => {
        handleAddStage();
        setAsyncStages('');
    }, [asyncStages]);

    useEffect(() => {
        // console.log('useEffect fired, id =', id);

        if (!id) {
            console.log('No id, skipping API call');
            return;
        }

        dispatch(getWorkflowById(id));
        // console.log('Workflow name: ');
    }, [id, dispatch]);

    return (
        <>
            <div className="add-container">
                <h1>{id ? 'Edit Workflow' : 'Create Workflow'}</h1>
                <button className="add-btn" onClick={workFlowAdd}>
                    <b className=""> {id ? 'Edit' : 'Create'}</b>
                </button>
            </div>
            <div className="workflow-details">
                <div className="add-workflow-group">
                    <Label className="workfloww-name-label">Workflow Name :</Label>
                    <Input
                        className="workflow-name"
                        placeholder="Workflow name"
                        type="text"
                        value={workflowEdit.name}
                        onChange={(e) =>
                            setWorkflowEdit((prev) => ({
                                ...prev,
                                name: e.target.value
                            }))
                        }
                    />
                </div>
            </div>
            <div className="workflow-stages">
                <div className="add-stage-container">
                    <AsyncPaginate
                        className="search-stage"
                        placeholder="Search Stage"
                        value={asyncStages}
                        loadOptions={StageOptions}
                        onChange={setAsyncStages}
                        additional={{ page: 0 }}
                        isClearable
                        // isMulti={true}
                    />
                </div>
            </div>
            <div>
                <div className="add-stages-scroll-container">
                    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
                        <div className="w-full max-w-lg">
                            {/* <DndBoard stages={workflow.stages} onStagesChange={handleStagesChange} /> */}

                            <DndBoard
                                stages={workflowEdit.stages}
                                onStagesChange={(updatedStages) =>
                                    setWorkflowEdit((prev) => ({
                                        ...prev,
                                        stages: updatedStages
                                    }))
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
// --- Sortable Item Component ---
function SortableStage({ stage, onRemove }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: stage.stageId,
        stageLevel: stage.stageLevel
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 'auto',
        opacity: isDragging ? 0.5 : 1
    };

    return (
        <>
            <div ref={setNodeRef} style={style} {...attributes} {...listeners} className={`stage-dnd-item ${isDragging ? 'dragging' : ''}`}>
                <Card className="stage-card">
                    {/* Delete button (top-right) */}
                    <button
                        className="bi bi-trash stage-delete"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove(stage.stageId);
                        }}
                        title="Remove Stage"
                    />

                    <div className="stage-card-content">
                        {/* Drag handle */}
                        <div className="stage-drag-handle">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M7 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm6-12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
                            </svg>
                        </div>

                        {/* Stage info */}
                        <div className="stage-info">
                            <div className="stage-name">Stage Name:{stage.stageName}</div>
                            <div className="stage-level">Level {stage.stageLevel}</div>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
}

// --- Main Board Component ---
export function DndBoard({ stages, onStagesChange }) {
    // Local state to manage immediate UI updates during drag
    // We initialize with the sorted version of stages
    // console.log('After Load Stages :', stages);
    const [items, setItems] = useState([]);

    // const [items, setItems] = [...stages].sort((a, b) => a.stageLevel - b.stageLevel);

    // Requirement 1: On initial load (or prop update), sort by stageLevel ASC
    useEffect(() => {
        if (!Array.isArray(stages)) return;

        setItems([...stages].sort((a, b) => a.stageLevel - b.stageLevel));
    }, [stages]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        console.log('Active :', active);
        console.log('Over :', over);

        if (active.id !== over?.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((item) => item.stageId === active.id);
                const newIndex = items.findIndex((item) => item.stageId === over.id);

                // 1. Move the item in the array
                const reorderedItems = arrayMove(items, oldIndex, newIndex);

                // Requirement 4: Recalculate stageLevel
                // First card -> stageLevel = 1, etc.
                const updatedItems = reorderedItems.map((item, index) => ({
                    ...item,
                    stageLevel: index + 1 // 1-based index
                }));

                // Requirement 7: Expose callback
                if (onStagesChange) {
                    onStagesChange(updatedItems);
                }

                return updatedItems;
            });
        }
    };

    const handleRemove = (id) => {
        setItems((currentItems) => {
            const newItems = currentItems.filter((item) => item.stageId !== id);
            // Recalculate levels for remaining items
            const updatedItems = newItems.map((item, index) => ({
                ...item,
                stageLevel: index + 1
            }));

            if (onStagesChange) {
                onStagesChange(updatedItems);
            }
            return updatedItems;
        });
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 min-h-[300px] w-full max-w-md mx-auto">
                {/* <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Pipeline Stages</h3> */}

                <SortableContext items={items.map((stage) => stage.stageId)} strategy={verticalListSortingStrategy}>
                    {items.map((stage) => (
                        <SortableStage key={stage.stageId} stage={stage} onRemove={handleRemove} />
                    ))}
                </SortableContext>

                {items.length === 0 && <div className="text-center text-gray-400 py-8">No stages yet. Add one to get started.</div>}
            </div>
        </DndContext>
    );
}

export default Workflow;
