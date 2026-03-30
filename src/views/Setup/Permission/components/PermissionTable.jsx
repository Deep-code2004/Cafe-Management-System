// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** Add New Modal Component
import PermissionModal from './Modal';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';

// ** Feather Icons
import { Plus, Edit, Trash2 } from 'react-feather';

// ** Reactstrap Imports
import { Row, Col, Card, Button, CardTitle, CardHeader, CardBody } from 'reactstrap';

import { useSelector, useDispatch } from 'react-redux';

// DataGrid Skeleton Import
import DataGridSkeleton from '@components/data-grid-skeleton';

import { deletePermission, getPermission } from '../store';
// Dev Express Imports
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
} from 'devextreme-react/data-grid';

import { ExcelExport } from '@utils';
import { Icon } from '@iconify/react/dist/iconify.js';
import { CommonGridColumns } from '@utils';
import { useSkin } from '@hooks/useSkin';

const Table = () => {
    // dispatch object
    const dispatch = useDispatch();

    const { skin } = useSkin();

    const permissionStore = useSelector((state) => state.permissions?.data || []);

    // ** DataGrid reference
    const dataGrid = useRef(null);

    // ** States
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [permissionData, setPermissionData] = useState({});
    const [loading, setLoading] = useState(false);

    // ** Function to handle Modal toggle
    const handleModal = (data) => {
        if (data && data?.target === undefined) {
            setPermissionData(data);
        } else {
            setPermissionData({});
        }
        setModal(!modal);
    };

    const handleDeleteModal = (row) => {
        deleteId ? setDeleteId() : setDeleteId(row.id);
        setDeleteModal(!deleteModal);
    };

    const filterBuilderPopupPosition = {
        of: window,
        at: 'top',
        my: 'top',
        offset: { y: 10 }
    };
    const pageSizes = [10, 25, 50, 100];

    const deleteFunction = async () => {
        return await dispatch(deletePermission(deleteId))
            .unwrap()
            .then(() => {
                handleDeleteModal();
            })
            .catch(() => {});
    };

    // ** Get All Permissions
    const getAllPermission = async () => {
        setLoading(true);
        return dispatch(getPermission())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        getAllPermission();
    }, []);

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="ic:baseline-security" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Permission(s)</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Permission</span>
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
                            A permission provides granular access to specific actions and resources within the application.
                        </p>
                    </Row>

                    <hr className="m-0 mb-0" />
                    {loading ? (
                        <DataGridSkeleton />
                    ) : (
                        <DataGrid
                            dataSource={permissionStore}
                            showBorders={true}
                            autoExpandAll={true}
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
                            
                            <Column dataField="name" caption="Permission Name" dataType="string" />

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
                        </DataGrid>
                    )}
                </CardBody>
            </Card>

            <PermissionModal open={modal} handleModal={handleModal} data={permissionData} getAllPermission={getAllPermission} />

            <DeleteModal open={deleteModal} title="Delete Permission" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default Table;
