// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** React Router Dom
import { useNavigate } from 'react-router-dom';

// ** Add New Modal Component
// import RoleModal from './Modal';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';

// ** Feather Icons
import { Plus, Edit, Trash2, Check, X, Shield } from 'react-feather';

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardTitle, CardHeader, Badge, CardBody } from 'reactstrap';

import { useSelector, useDispatch } from 'react-redux';

// DataGrid Skeleton Import
import DataGridSkeleton from '@components/data-grid-skeleton';

import modules from '@src/service/modules';
// import { deleteRole, getRole, updateLevelRole, updateStatus } from '../store';
// Dev Express Imports
import DataGrid, {
    SearchPanel,
    Scrolling,
    Column,
    Paging,
    Pager,
    Lookup,
    FilterRow,
    HeaderFilter,
    Button as DevBtn,
    Selection,
    GroupPanel,
    Export,
    FilterPanel,
    FilterBuilderPopup,
    LoadPanel,
    RowDragging
} from 'devextreme-react/data-grid';

import { ExcelExport } from '@utils';
import { Icon } from '@iconify/react/dist/iconify.js';
import { CommonGridColumns } from '@utils';
import { useSkin } from '@hooks/useSkin';
import { deleteRight } from '../store';
import RightModal from './RightModal';
import { toast } from 'react-toastify';

const Table = () => {
    // navigate object
    const navigate = useNavigate();

    // dispatch object
    const dispatch = useDispatch();

    const { skin } = useSkin();

    // from redux store
    const rightStore = useSelector((state) => state.rolePermisson.data);
    const roleId = useSelector((state) => state.rolePermisson.selectedRole.id);
    // ** DataGrid reference
    const dataGrid = useRef(null);

    // ** States
    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [roleData, setRoleData] = useState({});
    const [loading, setLoading] = useState(false);

    // ** Function to handle Modal toggle
    const handleModal = (data) => {
        if (data) {
            console.log(data);
            setRoleData(data);
        } else {
            setRoleData({});
        }
        setModal(!modal);
    };

    const handleDeleteModal = (row) => {
        deleteId ? setDeleteId() : setDeleteId(row.permissionId);
        // roleId ? setRoleID() : setRoleID(row.role);
        setDeleteModal(!deleteModal);
    };

    const filterBuilderPopupPosition = {
        of: window,
        at: 'top',
        my: 'top',
        offset: { y: 10 }
    };
    const pageSizes = [10, 25, 50, 100];

    const status = {
        0: { color: 'light-danger', title: 'Inactive' },
        1: { color: 'light-success', title: 'Active' }
    };

    const CustomLabel = ({ htmlFor }) => {
        return (
            <Label className="form-check-label" htmlFor={htmlFor}>
                <span className="switch-icon-left">
                    <Check size={14} />
                </span>
                <span className="switch-icon-right">
                    <X size={14} />
                </span>
            </Label>
        );
    };

    const deleteFunction = async () => {
        console.log('deleting functiuon');

        return await dispatch(deleteRight({ id: deleteId, roleId }))
            .unwrap()
            .then((res) => {
                toast.success(res.data.message);
                handleDeleteModal();
            })
            .catch((err) => {});
    };

    const onReorder = async (e) => {
        const visibleRows = e.component.getVisibleRows();
        const newData = [...rightStore];
        const toIndex = newData.findIndex((item) => item.id === visibleRows[e.toIndex].data.id);
        const fromIndex = newData.findIndex((item) => item.id === e.itemData.id);
        newData.splice(fromIndex, 1);
        newData.splice(toIndex, 0, e.itemData);
        dispatch(updateLevelRole(newData.map((i) => i.id)));
    };

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="material-symbols:settings-account-box-outline" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Rights(s)</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Rights</span>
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
                                marginBottom: '7px'
                            }}
                        >
                            A role provides access to predefined menus and features depending on the assigned role to an administrator that
                            can have access to what admin needs.
                        </p>
                    </Row>

                    <hr className="m-0 mb-0" />
                    {loading ? (
                        <DataGridSkeleton />
                    ) : (
                        <DataGrid
                            dataSource={rightStore}
                            showBorders={true}
                            // showLoader={true}
                            autoExpandAll={true}
                            columnAutoWidth={true}
                            allowColumnReordering={true}
                            allowColumnResizing={true}
                            keyExpr="id"
                            onExporting={(e) => ExcelExport(e)}
                            ref={dataGrid}
                            className="data-grid-min-height"
                        >
                            <RowDragging allowReordering={true} onReorder={onReorder} showDragIcons={true} />

                            {/* <LoadPanel enabled={true} /> */}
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
                                                onClick={(e) => handleDeleteModal(data.data)}
                                                className="btn-icon rounded-circle"
                                                color="flat-danger"
                                            >
                                                <Trash2 size={17} />
                                            </Button.Ripple>
                                        </div>
                                    );
                                }}
                            />
                            <Column
                                dataField="permission.permissionName"
                                caption="Right"
                                dataType="string"
                                cellRender={(cell) => {
                                    return (
                                        <span style={{ cursor: 'pointer', color: 'rgb(115, 103, 240)', fontWeight: 'bold' }}>
                                            {cell.data.permission?.permissionName || cell.data.permission?.name || cell.data.permissionName}
                                        </span>
                                    );
                                }}
                            />
                            <Column
                                key="createdAt" // Use a unique key for each column
                                dataField="permission.createdAt"
                                caption="Created At"
                                dataType="date"
                                format="dd/MM/yyyy HH:mm:ss"
                                cellRender={(cell) => {
                                    const dateVal = cell.data.permission?.createdAt || cell.data.createdAt;
                                    return <span>{dateVal ? new Date(dateVal).toLocaleString() : ''}</span>
                                }}
                            />
                            <Column
                                key="createdBy"
                                dataField="permission.CreatedByUser.firstName"
                                caption="Created By"
                                dataType="string"
                                cellRender={(cellData) => {
                                    const user = cellData.data.permission || cellData.data;

                                    if (!user.CreatedByUser) {
                                        return null;
                                    }
                                    return (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <div className="common-grid-column-no-image text-primary">
                                                {user.CreatedByUser?.firstName?.[0]?.toUpperCase() || ''}
                                                {user.CreatedByUser?.lastName?.[0]?.toUpperCase() || ''}
                                            </div>
                                            <span>{user.CreatedByUser?.firstName + ' ' + user.CreatedByUser?.lastName}</span>
                                        </div>
                                    );
                                }}
                            />
                            <Column
                                key="updatedBy"
                                dataField="permission.UpdatedByUser.firstName"
                                caption="Updated By"
                                dataType="string"
                                cellRender={(cellData) => {
                                    const user = cellData.data.permission || cellData.data;
                                    if (!user.UpdatedByUser) {
                                        return null;
                                    }
                                    return (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <div className="common-grid-column-no-image text-primary">
                                                {user.UpdatedByUser?.firstName?.[0]?.toUpperCase() || ''}
                                                {user.UpdatedByUser?.lastName?.[0]?.toUpperCase() || ''}
                                            </div>
                                            <span>{user.UpdatedByUser?.firstName + ' ' + user.UpdatedByUser?.lastName}</span>
                                        </div>
                                    );
                                }}
                            />
                            {/* {CommonGridColumns({ createdAt: true, createdBy: true, updatedAt: true, updatedBy: true })} */}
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

            <RightModal open={modal} handleModal={handleModal} data={roleData} setModal={setModal} />

            <DeleteModal open={deleteModal} title="Delete Role" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default Table;
