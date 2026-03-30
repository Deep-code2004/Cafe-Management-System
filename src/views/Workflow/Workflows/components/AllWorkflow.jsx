import { React, useEffect, useState } from 'react';

import { useSelector, useDispatch } from 'react-redux';
import { getWorkflow, deleteWorkflow } from '../store';
import { getUserOptions } from '@src/views/Setup/User/store';
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Input, Row } from 'reactstrap';
// import '../../../../@core/scss/base/pages/app-workflow.scss';
import { AsyncPaginate } from 'react-select-async-paginate';
import { useNavigate, useSearchParams } from 'react-router-dom';
import WorkflowModal from './Modal';
import DeleteModal from '@components/delete-modal';

function AllWorkflow() {
    // const [dataStore, setDataStore] = useState([]);
    const dataStore = useSelector((state) => state.workflow?.data?.Workflows || []);
    const total = useSelector((state) => state.workflow?.data?.total || 0);
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [workflowData, setWorkflowData] = useState({});
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [value, setValue] = useState(null);
    const [users, setUsers] = useState(null);
    const [search, setSearch] = useState(searchParams.get('name') || '');

    const limit = 10;

    const pageFromUrl = Number(searchParams.get('page')) || 1;
    const offsetFromUrl = Number(searchParams.get('offset')) || 0;

    const [page, setPage] = useState(pageFromUrl);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const sortOptions = [
        { value: 'createdAt_ASC', label: 'First Created' },
        { value: 'createdAt_DESC', label: 'Recent Created' },
        { value: 'name_ASC', label: 'A-Z' },
        { value: 'name_DESC', label: 'Z-A' }
    ];

    const handleModal = (data) => {
        console.log('Data : ', data);
        if (data) {
            const workflow = (data = {
                id: data.id,
                name: data.name,
                createdBy: data.createdBy,
                createdAt: data.createdAt,
                stages: data.stages
            });
            setWorkflowData(data);
        } else {
            setWorkflowData({});
        }
        setModal(!modal);
    };

    const handleDeleteModal = (card) => {
        deleteId ? setDeleteId() : setDeleteId(card.id);
        setDeleteModal(!deleteModal);
    };

    const deleteFunction = async () => {
        console.log('Delete Hit');
        return await dispatch(deleteWorkflow(deleteId))
            .unwrap()
            .then((res) => {
                handleDeleteModal();
                getAllWorkflow();
            })
            .catch((err) => {
                console.log('Error : ', err);
            });
    };

    const loadOptions = async (search, loadedOptions, { page }) => {
        return {
            options: sortOptions,
            hasMore: false,
            additional: {
                page: 0
            }
        };
    };

    const updatePagination = (newPage) => {
        const newOffset = (newPage - 1) * limit;

        const params = new URLSearchParams(searchParams);
        params.set('page', newPage);
        params.set('limit', limit);
        params.set('offset', newOffset);

        setSearchParams(params);
    };

    // const nextPage = () => {
    //     updatePagination(page + 1);
    // };

    const hasNextPage = page * limit < total;

    const prevPage = () => {
        if (page > 1) {
            updatePagination(page - 1);
        }
    };

    const UsersOptions = async (search, loadedOptions, { page }) => {
        let limit = 10;
        let skip = page * limit;

        const res = await dispatch(getUserOptions()).unwrap();
        setLoading(false);

        const users = res;

        console.log('Users', res);
        return {
            options: users,
            hasMore: false,
            additional: {
                page: 0
            }
        };
    };

    const handleSearchClick = () => {
        const params = new URLSearchParams(searchParams);

        if (search.trim() || search === '') {
            params.set('name', search);
        } else {
            params.delete('name');
        }

        params.set('page', 1);
        params.set('offset', 0);
        params.set('limit', limit);

        setSearchParams(params);
    };
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // prevents form submit/reload
            handleSearchClick();
        }
    };

    const handleSortCharnge = (selectedOption) => {
        setValue(selectedOption);

        const params = new URLSearchParams(searchParams);

        if (!selectedOption) {
            params.delete('order');
            params.delete('orderBy');
        } else {
            const [order, orderBy] = selectedOption.value.split('_');
            params.set('order', order);
            params.set('orderBy', orderBy);
        }

        params.set('page', 1);
        params.set('offset', 0);
        params.set('limit', limit);

        setSearchParams(params);
    };

    const handleCreatedByUserCharnge = (selectedOption) => {
        setUsers(selectedOption);

        const params = new URLSearchParams(searchParams);

        if (!selectedOption) {
            params.delete('createdBy');
        } else {
            const selectedUser = selectedOption.value;
            params.set('createdBy', selectedUser);
        }

        params.set('page', 1);
        params.set('offset', 0);
        params.set('limit', limit);

        setSearchParams(params);
    };

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
    };

    const getAllWorkflow = async () => {
        try {
            await dispatch(getWorkflow()).unwrap();
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.log(error, 'err');
        }
    };

    useEffect(() => {
        setLoading(true);

        const currentPage = Number(searchParams.get('page')) || 1;
        setPage(currentPage);

        // Ensure limit & offset always exist
        const hasLimit = searchParams.has('limit');
        const hasOffset = searchParams.has('offset');

        if (!hasLimit || !hasOffset) {
            updatePagination(currentPage);
            return;
        }

        getAllWorkflow();
        const order = searchParams.get('order');
        const orderBy = searchParams.get('orderBy');

        // if (!order || !orderBy) {
        //     setValue(null);
        //     return;
        // }

        if (order && orderBy) {
            const match = sortOptions.find((opt) => opt.value === `${order}_${orderBy}`);
            setValue(match || null);
        }

        const match = sortOptions.find((opt) => opt.value === `${order}_${orderBy}`);

        setValue(match || null);
    }, [searchParams]);

    useEffect(() => {
        const createdBy = searchParams.get('createdBy');
        if (!createdBy) {
            setUsers(null);
            return;
        }

        const loadSelectedUser = async () => {
            const res = await dispatch(getUserOptions()).unwrap();

            const match = res.find((user) => user.value === createdBy);

            if (match) {
                setUsers({
                    value: match.value,
                    label: match.label
                });
            }
        };

        loadSelectedUser();
    }, [searchParams]);
    const nextPage = () => {
        if (!hasNextPage) return;
        updatePagination(page + 1);
    };

    // useEffect(() => {
    //     if (!loading && dataStore.length === 0 && page > 1) {
    //         updatePagination(page - 1);
    //     }
    // }, [dataStore, loading]);

    return (
        <>
            <div className="add-container">
                <h1>All Workflow</h1>

                <button
                    className="add-btn"
                    onClick={() => {
                        navigate('/workflow/create-workflow');
                    }}
                >
                    <b className="bi bi-plus-lg add-icon"> Add</b>
                </button>
            </div>
            <div className="search-container">
                <div className="search-group">
                    <Input
                        className="search-bar"
                        placeholder="Search Workflow name"
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button className="search-btn" onClick={handleSearchClick}>
                        Search
                    </button>
                </div>

                <div className="filter-group">
                    <AsyncPaginate
                        className="dropdowns"
                        value={users}
                        loadOptions={UsersOptions}
                        onChange={handleCreatedByUserCharnge}
                        additional={{ page: 0 }}
                        isClearable
                    />
                    <AsyncPaginate
                        className="dropdowns"
                        value={value}
                        loadOptions={loadOptions}
                        onChange={handleSortCharnge}
                        additional={{ page: 0 }}
                        isClearable
                    />
                </div>
            </div>

            <div className="workflow-page">
                <div className="workflow-container">
                    {dataStore.length === 0 && !loading && <div className="empty-state">No workflows found</div>}

                    {dataStore?.map((data) => (
                        <Card key={data.id} className="workflow-card border-2">
                            <CardHeader className="workflow-card__header">
                                <i className="bi bi-diagram-3 workflow-icon"></i>
                                <h6 className="workflow-card__title">{data.name}</h6>

                                {data !== false && (
                                    // <Button.Ripple
                                    //     onClick={(e) => handleModal(data.data)}
                                    //     className="btn-icon rounded-circle"
                                    //     color="flat-warning"
                                    // >
                                    //     <Edit size={17} />
                                    // </Button.Ripple>
                                    <i className="bi bi-arrow-right open-workflow" onClick={(e) => handleModal(data)}></i>
                                )}
                            </CardHeader>

                            <CardBody className="workflow-card__body">
                                <span className="workflow-card__stages">
                                    <b>Stages</b> : {data.stages.length}
                                </span>
                                <span className="workflow-card__stages">
                                    <b>Creator :</b> {data.createdBy}
                                </span>
                                <span className="workflow-card__stages">
                                    <b>Created at</b> : {formatDate(data.createdAt)}
                                </span>
                            </CardBody>
                            <CardFooter className="workflow-card__footer">
                                <button
                                    className="bi bi-pencil-square action-icon edit"
                                    onClick={() => {
                                        navigate('/workflow/update-workflow/' + data.id);
                                    }}
                                >
                                    <b className="action-icon-text"> Edit</b>
                                </button>
                                {data !== false && (
                                    <button className="bi bi-trash action-icon delete" onClick={(e) => handleDeleteModal(data)}>
                                        <b className="action-icon-text"> Delete</b>
                                    </button>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* <div className="pagination-container">
                    <button className="pagination-btn" disabled={page === 1} onClick={prevPage}>
                        Prev
                    </button>

                    <span className="pagination-page">Page {page}</span>

                    <button className="pagination-btn" disabled={dataStore.length === 0 || dataStore.length < limit} onClick={nextPage}>
                        Next
                    </button>
                </div> */}
                <div className="pagination-container">
                    <button className="pagination-btn" disabled={page === 1} onClick={prevPage}>
                        ‹
                    </button>

                    <span className="pagination-page">
                        Page <strong>{page}</strong>
                    </span>

                    <button className="pagination-btn" disabled={!hasNextPage} onClick={nextPage}>
                        ›
                    </button>
                </div>
            </div>

            <WorkflowModal open={modal} handleModal={handleModal} data={workflowData} />

            <DeleteModal open={deleteModal} title="Delete Role" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </>
    );
}

export default AllWorkflow;
