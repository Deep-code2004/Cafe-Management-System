// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** Add New Modal Component
import CategoryModal from './Modal';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';

// ** Feather Icons
import { Plus, Edit, Trash2, List } from 'react-feather';

// ** Reactstrap Imports
import { Row, Col, Card, Button, CardTitle, CardHeader, CardBody } from 'reactstrap';

import { useSelector, useDispatch } from 'react-redux';

// DataGrid Skeleton Import
import DataGridSkeleton from '@components/data-grid-skeleton';

import { deleteCategory, getCategory } from '../store';
import { useNavigate } from 'react-router-dom';

// Dev Express Imports
import TreeList, {
    SearchPanel,
    Scrolling,
    Column,
    FilterRow,
    HeaderFilter,
    Selection,
    RowDragging
} from 'devextreme-react/tree-list';

import { ExcelExport } from '@utils';
import { Icon } from '@iconify/react/dist/iconify.js';
import { useSkin } from '@hooks/useSkin';

const CategoryTable = () => {
    // dispatch object
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { skin } = useSkin();

    const categoryStore = useSelector((state) => state.categories?.data || []);

    // ** TreeList reference
    const treeListRef = useRef(null);

    // ** States
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [categoryData, setCategoryData] = useState({});
    const [loading, setLoading] = useState(false);

    // ** Function to handle Modal toggle
    const handleModal = (data) => {
        if (data && data?.target === undefined) {
            setCategoryData(data);
        } else {
            setCategoryData({});
        }
        setModal(!modal);
    };

    const handleAddSubCategory = (parentData) => {
        // Pre-fill modal with parentCategoryId
        setCategoryData({ parentCategoryId: parentData.id });
        setModal(true);
    };

    const handleDeleteModal = (row) => {
        deleteId ? setDeleteId() : setDeleteId(row.id);
        setDeleteModal(!deleteModal);
    };

    const deleteFunction = async () => {
        return await dispatch(deleteCategory(deleteId))
            .unwrap()
            .then(() => {
                handleDeleteModal();
                getAllCategory();
            })
            .catch(() => {});
    };

    // ** Get All Categories
    const getAllCategory = async () => {
        setLoading(true);
        return dispatch(getCategory())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        getAllCategory();
    }, []);

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="carbon:category" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Categories</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Category</span>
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
                            Manage infinite-level hierarchical Service Categories for the platform.
                        </p>
                    </Row>

                    <hr className="m-0 mb-0" />
                    {loading ? (
                        <DataGridSkeleton />
                    ) : (
                        <TreeList
                            dataSource={categoryStore}
                            showBorders={true}
                            autoExpandAll={true}
                            columnAutoWidth={true}
                            allowColumnReordering={true}
                            allowColumnResizing={true}
                            keyExpr="id"
                            parentIdExpr="parentCategoryId"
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
                                                title="Edit Category"
                                            >
                                                <Edit size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => handleAddSubCategory(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-primary"
                                                title="Add Sub Category"
                                            >
                                                <Plus size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => navigate('/setup/service-management/service?categoryId=' + data.data.id)}
                                                className="btn-icon rounded-circle"
                                                color="flat-info"
                                                title="View/Add Services"
                                            >
                                                <List size={17} />
                                            </Button.Ripple>
                                            <Button.Ripple
                                                onClick={() => handleDeleteModal(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-danger"
                                                title="Delete Category"
                                            >
                                                <Trash2 size={17} />
                                            </Button.Ripple>
                                        </div>
                                    );
                                }}
                            />
                            
                            <Column dataField="name" caption="Category Name" dataType="string" />
                            <Column dataField="description" caption="Description" dataType="string" />
                            <Column dataField="displayOrder" caption="Display Order" dataType="number" />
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
                            <Column dataField="updatedAt" caption="Updated At" dataType="date" format="dd/MM/yyyy HH:mm:ss" />
                            
                        </TreeList>
                    )}
                </CardBody>
            </Card>

            {modal && <CategoryModal open={modal} handleModal={handleModal} data={categoryData} getAllCategory={getAllCategory} categories={categoryStore} />}

            <DeleteModal open={deleteModal} title="Delete Category" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default CategoryTable;
