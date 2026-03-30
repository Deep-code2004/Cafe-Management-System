// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** Add New Modal Component
import ServiceModal from './Modal';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';

// ** Feather Icons
import { Plus, Edit, Trash2 } from 'react-feather';

// ** Reactstrap Imports
import { Row, Col, Card, Button, CardTitle, CardHeader, CardBody } from 'reactstrap';

import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

// DataGrid Skeleton Import
import DataGridSkeleton from '@components/data-grid-skeleton';

import { deleteService, getService } from '../store';
import { getCategory } from '../../Category/store'; // To fetch categories for the dropdown

// Dev Express Imports
import TreeList, {
    SearchPanel,
    Scrolling,
    Column,
    FilterRow,
    HeaderFilter,
    Selection
} from 'devextreme-react/tree-list';

import { ExcelExport } from '@utils';
import { Icon } from '@iconify/react/dist/iconify.js';
import { useSkin } from '@hooks/useSkin';

const ServiceTable = () => {
    // dispatch object
    const dispatch = useDispatch();
    const location = useLocation();

    const { skin } = useSkin();

    const serviceStore = useSelector((state) => state.services?.data || []);
    const categoryStore = useSelector((state) => state.categories?.data || []);

    // ** Check URL for preselected category for filtered view
    const queryParams = new URLSearchParams(location.search);
    const preselectedCategoryId = queryParams.get('categoryId');

    // ** TreeList reference
    const treeListRef = useRef(null);

    // ** States
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [serviceData, setServiceData] = useState({});
    const [loading, setLoading] = useState(false);

    // ** Function to handle Modal toggle
    const handleModal = (data) => {
        if (data && data?.target === undefined) {
            setServiceData(data);
        } else {
            setServiceData(preselectedCategoryId ? { categoryId: preselectedCategoryId } : {});
        }
        setModal(!modal);
    };

    const handleAddChildService = (parentData) => {
        // Pre-fill modal with parentServiceId and the same category
        setServiceData({ 
            parentServiceId: parentData.id, 
            categoryId: parentData.categoryId 
        });
        setModal(true);
    };

    const handleDeleteModal = (row) => {
        deleteId ? setDeleteId() : setDeleteId(row.id);
        setDeleteModal(!deleteModal);
    };

    const deleteFunction = async () => {
        return await dispatch(deleteService(deleteId))
            .unwrap()
            .then(() => {
                handleDeleteModal();
                getAllService();
            })
            .catch(() => {});
    };

    const getAllService = async () => {
        setLoading(true);
        // Pre-fetch categories if empty to ensure dropdown populates cleanly
        if (categoryStore.length === 0) dispatch(getCategory());
        
        return dispatch(getService())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        getAllService();
    }, []);

    // If viewing services for a specific category, filter the data visually
    const displayData = preselectedCategoryId 
        ? serviceStore.filter(s => s.categoryId === preselectedCategoryId)
        : serviceStore;

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="carbon:service-desk" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Services</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Service</span>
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
                            Manage hierarchy-based Services mapped to individual Categories.
                        </p>
                    </Row>

                    <hr className="m-0 mb-0" />
                    {loading ? (
                        <DataGridSkeleton />
                    ) : (
                        <TreeList
                            dataSource={displayData}
                            showBorders={true}
                            autoExpandAll={true}
                            columnAutoWidth={true}
                            allowColumnReordering={true}
                            allowColumnResizing={true}
                            keyExpr="id"
                            parentIdExpr="parentServiceId"
                            onExporting={(e) => ExcelExport(e)}
                            ref={treeListRef}
                            className="data-grid-min-height"
                        >

                            <FilterRow visible={true} />
                            <SearchPanel visible={true} highlightCaseSensitive={false} />
                            <HeaderFilter visible={true} />
                            <Scrolling mode="standard" />
                            <Selection mode="multiple" />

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
                                                title="Edit Service"
                                            >
                                                <Edit size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => handleAddChildService(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-primary"
                                                title="Add Child Service"
                                            >
                                                <Plus size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => handleDeleteModal(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-danger"
                                                title="Delete Service"
                                            >
                                                <Trash2 size={17} />
                                            </Button.Ripple>
                                        </div>
                                    );
                                }}
                            />
                            
                            <Column dataField="name" caption="Service Name" dataType="string" />
                            <Column 
                                dataField="categoryName" 
                                caption="Category" 
                                cellRender={(cell) => {
                                    const cat = categoryStore.find(c => c.id === cell.data.category.name);
                                    return <span>{cat ? cat.name : cell.data.category.name}</span>;
                                }}
                            />
                            <Column 
                                dataField="basePrice" 
                                caption="Base Price" 
                                dataType="number" 
                                cellRender={(cell) => <span>${cell.data.basePrice}</span>} 
                            />
                            <Column dataField="priceType" caption="Price Type" dataType="string" />
                            <Column 
                                dataField="estimatedDurationMinutes" 
                                caption="Duration" 
                                dataType="number" 
                                cellRender={(cell) => <span>{cell.data.estimatedDurationMinutes} mins</span>}
                            />
                            <Column 
                                dataField="isActive" 
                                caption="Status" 
                                dataType="boolean"
                                cellRender={(cell) => {
                                    return (
                                        <span className={`badge ${cell.data.isActive ? 'bg-light-success' : 'bg-light-danger'} rounded-pill`}>
                                            {cell.data.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    );
                                }}
                            />

                            <Column dataField="createdAt" caption="Created At" dataType="date" format="dd/MM/yyyy HH:mm:ss" />
                            
                        </TreeList>
                    )}
                </CardBody>
            </Card>

            {modal && <ServiceModal open={modal} handleModal={handleModal} data={serviceData} services={serviceStore} categories={categoryStore} />}

            <DeleteModal open={deleteModal} title="Delete Service" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default ServiceTable;
