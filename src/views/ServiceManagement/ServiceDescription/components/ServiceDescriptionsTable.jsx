import React, { Fragment, useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Card, Button, CardTitle, CardHeader, CardBody, Badge, Table } from 'reactstrap';
import { Plus, Edit, Trash2 } from 'react-feather';
import { Icon } from '@iconify/react/dist/iconify.js';

import DataGrid, {
    SearchPanel,
    Scrolling,
    Column,
    Paging,
    Pager,
    FilterRow,
    HeaderFilter,
    Selection,
    GroupPanel,
    Export,
    FilterPanel,
    FilterBuilderPopup,
    MasterDetail
} from 'devextreme-react/data-grid';

import { getAllServiceDescriptions, deleteServiceDescription } from '../store';
import { getService } from '../../Service/store';

import DataGridSkeleton from '@components/data-grid-skeleton';
import DeleteModal from '@components/delete-modal';
import ServiceDescriptionModal from './Modal';

import { ExcelExport, CommonGridColumns } from '@utils';
import { useSkin } from '@hooks/useSkin';

// Master Detail Component — renders content preview for each row
const DetailTemplate = ({ data }) => {
    const rowData = data.data || data;
    const contentTypes = rowData.contentTypes || [];

    return (
        <div style={{ padding: '16px 24px' }}>
            {/* Text Content */}
            {contentTypes.includes('text') && rowData.textContent && (
                <div className="mb-2">
                    <div className="d-flex align-items-center mb-75">
                        <Badge color="light-primary" className="me-1">
                            <Icon icon="lucide:text" width={14} height={14} className="me-50" />
                            Text
                        </Badge>
                    </div>
                    <div
                        style={{
                            padding: '12px 16px',
                            backgroundColor: 'rgba(115, 103, 240, 0.05)',
                            borderLeft: '3px solid #7367f0',
                            borderRadius: '4px',
                            fontSize: '14px',
                            lineHeight: '1.6',
                            color: '#5e5873'
                        }}
                    >
                        {rowData.textContent}
                    </div>
                </div>
            )}

            {/* Image URLs */}
            {contentTypes.includes('image') && rowData.imageUrls && rowData.imageUrls.length > 0 && (
                <div className="mb-2">
                    <div className="d-flex align-items-center mb-75">
                        <Badge color="light-success" className="me-1">
                            <Icon icon="lucide:image" width={14} height={14} className="me-50" />
                            Images ({rowData.imageUrls.length})
                        </Badge>
                    </div>
                    <div className="d-flex flex-wrap gap-1">
                        {rowData.imageUrls.map((url, idx) => (
                            <div
                                key={idx}
                                style={{
                                    border: '1px solid #ebe9f1',
                                    borderRadius: '6px',
                                    overflow: 'hidden',
                                    maxWidth: '200px'
                                }}
                            >
                                <img
                                    src={url}
                                    alt={`Image ${idx + 1}`}
                                    style={{
                                        width: '100%',
                                        height: '120px',
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                <div
                                    style={{
                                        display: 'none',
                                        height: '120px',
                                        width: '200px',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: '#f8f8f8',
                                        color: '#b9b9c3',
                                        fontSize: '12px',
                                        flexDirection: 'column'
                                    }}
                                >
                                    <Icon icon="lucide:image-off" width={24} height={24} />
                                    <span className="mt-50">Preview unavailable</span>
                                </div>
                                <div
                                    style={{
                                        padding: '6px 10px',
                                        fontSize: '11px',
                                        color: '#6e6b7b',
                                        borderTop: '1px solid #ebe9f1',
                                        wordBreak: 'break-all'
                                    }}
                                >
                                    <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: '#7367f0' }}>
                                        {url.length > 40 ? url.substring(0, 40) + '...' : url}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Process Steps */}
            {contentTypes.includes('process') && rowData.processSteps && rowData.processSteps.length > 0 && (
                <div className="mb-2">
                    <div className="d-flex align-items-center mb-75">
                        <Badge color="light-warning" className="me-1">
                            <Icon icon="lucide:list-ordered" width={14} height={14} className="me-50" />
                            Process Steps ({rowData.processSteps.length})
                        </Badge>
                    </div>
                    <Table bordered responsive size="sm" style={{ fontSize: '13px' }}>
                        <thead style={{ backgroundColor: '#f3f2f7' }}>
                            <tr>
                                <th style={{ width: '80px' }}>Step #</th>
                                <th style={{ width: '200px' }}>Title</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rowData.processSteps.map((step, idx) => (
                                <tr key={idx}>
                                    <td>
                                        <Badge color="light-info" pill>
                                            {step.step}
                                        </Badge>
                                    </td>
                                    <td className="fw-bold">{step.title}</td>
                                    <td>{step.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            )}

            {/* Fallback if no content */}
            {!contentTypes.includes('text') && !contentTypes.includes('image') && !contentTypes.includes('process') && (
                <div style={{ color: '#b9b9c3', fontStyle: 'italic' }}>No content details available.</div>
            )}
        </div>
    );
};

const ServiceDescriptionsTable = () => {
    const dispatch = useDispatch();
    const { skin } = useSkin();
    const dataGrid = useRef(null);

    const store = useSelector((state) => state.serviceDescriptions?.data || []);
    const serviceStore = useSelector((state) => state.services?.data || []);

    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [selectedData, setSelectedData] = useState({});
    const [loading, setLoading] = useState(false);

    const handleModal = (data) => {
        if (data && data?.target === undefined) {
            setSelectedData(data);
        } else {
            setSelectedData({});
        }
        setModal(!modal);
    };

    const handleDeleteModal = (row) => {
        deleteId ? setDeleteId() : setDeleteId(row.id || row.serviceDescriptionId);
        setDeleteModal(!deleteModal);
    };

    const deleteFunction = async () => {
        return await dispatch(deleteServiceDescription(deleteId))
            .unwrap()
            .then(() => {
                handleDeleteModal();
            })
            .catch(() => {});
    };

    const fetchData = async () => {
        setLoading(true);
        if (serviceStore.length === 0) {
            dispatch(getService());
        }
        return dispatch(getAllServiceDescriptions())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filterBuilderPopupPosition = {
        of: window,
        at: 'top',
        my: 'top',
        offset: { y: 10 }
    };
    const pageSizes = [10, 25, 50, 100];

    // Helper to render content types as colored badges
    const contentTypesRender = (rowData) => {
        const types = rowData.value;
        if (!types || !Array.isArray(types)) return rowData.value || '';

        const colorMap = {
            text: 'light-primary',
            image: 'light-success',
            process: 'light-warning'
        };

        return (
            <div className="d-flex flex-wrap gap-50">
                {types.map((type, idx) => (
                    <Badge key={idx} color={colorMap[type] || 'light-secondary'} pill>
                        {type}
                    </Badge>
                ))}
            </div>
        );
    };

    // Helper to show service name
    const serviceNameRender = (rowData) => {
        const service = serviceStore.find(s => s.id === rowData.value || s.serviceId === rowData.value || s._id === rowData.value);
        return service ? service.name : rowData.value;
    };

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="ic:baseline-description" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Service Description(s)</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Service Description</span>
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardBody>
                    <Row>
                        <p
                            style={{
                                fontSize: '15px',
                                color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                width: '830px',
                                marginBottom: '15px'
                            }}
                        >
                            Manage dynamic descriptions for different services, including text, images, and process steps.
                        </p>
                    </Row>

                    <hr className="m-0 mb-0" />
                    {loading ? (
                        <DataGridSkeleton />
                    ) : (
                        <DataGrid
                            dataSource={store}
                            showBorders={true}
                            autoExpandAll={false}
                            columnAutoWidth={true}
                            allowColumnReordering={true}
                            allowColumnResizing={true}
                            keyExpr="id"
                            onExporting={(e) => ExcelExport(e)}
                            ref={dataGrid}
                            className="data-grid-min-height"
                        >
                            <FilterRow visible={true} />
                            <SearchPanel visible={true} highlightCaseSensitive={false} />
                            <HeaderFilter visible={true} />
                            <Scrolling mode="standard" scrollByContent />
                            <FilterPanel visible={true} />
                            <FilterBuilderPopup position={filterBuilderPopupPosition} />
                            <Selection mode="multiple" />
                            <GroupPanel visible={true} />
                            <Export enabled={true} allowExportSelectedData={true} />

                            <Column
                                type="buttons"
                                caption="Action"
                                allowReordering={false}
                                allowResizing={false}
                                allowExporting={false}
                                cssClass="p-0"
                                cellRender={(data) => {
                                    return (
                                        <div className="d-flex">
                                            <Button.Ripple
                                                onClick={() => handleModal(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-warning"
                                            >
                                                <Edit size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => handleDeleteModal(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-danger"
                                            >
                                                <Trash2 size={17} />
                                            </Button.Ripple>
                                        </div>
                                    );
                                }}
                            />
                            
                            <Column dataField="serviceId" caption="Service Name" cellRender={serviceNameRender} />
                            <Column dataField="heading" caption="Heading" dataType="string" />
                            <Column dataField="contentTypes" caption="Content Types" cellRender={contentTypesRender} />
                            <Column dataField="shortOrder" caption="Short Order" dataType="number" />

                            {CommonGridColumns({ createdAt: true, createdBy: true, updatedAt: true, updatedBy: true })}
                            
                            <Paging defaultPageSize={10} />
                            <Pager
                                visible={true}
                                allowedPageSizes={pageSizes}
                                showPageSizeSelector={true}
                                displayMode="full"
                                showInfo={true}
                                showNavigationButtons={true}
                            />

                            {/* Expandable row detail showing text, images, process steps */}
                            <MasterDetail
                                enabled={true}
                                component={DetailTemplate}
                            />
                        </DataGrid>
                    )}
                </CardBody>
            </Card>

            <ServiceDescriptionModal open={modal} handleModal={handleModal} data={selectedData} fetchData={fetchData} />

            <DeleteModal open={deleteModal} title="Delete Service Description" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default ServiceDescriptionsTable;
