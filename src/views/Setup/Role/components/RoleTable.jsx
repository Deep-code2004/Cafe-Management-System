// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** React Router Dom
import { useNavigate } from 'react-router-dom';

// ** Add New Modal Component
import RoleModal from './Modal';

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
import { deleteRole, getRole, updateLevelRole, updateStatus } from '../store';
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
import { clearRights } from '../Rights/store';

const Table = () => {
    // navigate object
    const navigate = useNavigate();

    // dispatch object
    const dispatch = useDispatch();

    const { skin } = useSkin();

    const roleStore = useSelector((state) => state.roles.data);
    // const roleId=useSelector((state)=>state.roles)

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
        console.log('Role Data :', data);
        if (data) {
            setRoleData(data);
        } else {
            setRoleData({});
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
        return await dispatch(deleteRole(deleteId))
            .unwrap()
            .then((res) => {
                handleDeleteModal();
            })
            .catch((err) => {});
    };

    // ** Get All Roles
    const getAllRole = async () => {
        setLoading(true);
        return dispatch(getRole())
            .unwrap()
            .then((res) => {
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
            });
    };

    // ** status change api
    const statusChange = async (id) => {
        dispatch(updateStatus(id));
    };

    const onReorder = async (e) => {
        const visibleRows = e.component.getVisibleRows();
        const newData = [...roleStore];
        const toIndex = newData.findIndex((item) => item.id === visibleRows[e.toIndex].data.id);
        const fromIndex = newData.findIndex((item) => item.id === e.itemData.id);
        newData.splice(fromIndex, 1);
        newData.splice(toIndex, 0, e.itemData);
        dispatch(updateLevelRole(newData.map((i) => i.id)));
    };

    useEffect(() => {
        getAllRole();
        dispatch(clearRights());
    }, []);

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="material-symbols:settings-account-box-outline" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">Role(s)</span>
                        </CardTitle>
                        <div>
                            <Button color="primary" onClick={handleModal}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">Add Role</span>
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
                            // editing={true    }
                            dataSource={roleStore}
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
                                                onClick={(e) => {
                                                    navigate(`/setup/role/rights/${data.data.id}`, { state: data.data.name });
                                                }}
                                                className="btn-icon rounded-circle"
                                                color="flat-warning"
                                            >
                                                <Shield size={17} />
                                            </Button.Ripple>
                                            {data.data.systemDefault == false && (
                                                <Button.Ripple
                                                    onClick={(e) => handleModal(data.data)}
                                                    className="btn-icon rounded-circle"
                                                    color="flat-warning"
                                                >
                                                    <Edit size={17} />
                                                </Button.Ripple>
                                            )}
                                            {data.data.systemDefault == false && (
                                                <Button.Ripple
                                                    onClick={(e) => handleDeleteModal(data.data)}
                                                    className="btn-icon rounded-circle"
                                                    color="flat-danger"
                                                >
                                                    <Trash2 size={17} />
                                                </Button.Ripple>
                                            )}
                                        </div>
                                    );
                                }}
                            />
                            <Column
                                caption="Switch"
                                allowReordering={false}
                                allowResizing={false}
                                allowExporting={false}
                                cellRender={(cell) => {
                                    const isSystemDefault = cell?.data?.systemDefault === true;
                                    return (
                                        <>
                                            <div className="d-flex">
                                                <div className="form-switch form-check-success">
                                                    <Input
                                                        type="switch"
                                                        defaultChecked={cell?.data?.status == 1}
                                                        id={cell?.data?.id}
                                                        name={cell?.data?.id}
                                                        disabled={isSystemDefault}
                                                        onChange={() => {
                                                            if (!isSystemDefault) {
                                                                statusChange(cell?.data?.id);
                                                            }
                                                        }}
                                                    />
                                                    <CustomLabel htmlFor={cell?.data?.id} />
                                                </div>
                                            </div>
                                        </>
                                    );
                                }}
                            />
                            <Column
                                dataField="name"
                                caption="Role"
                                dataType="string"
                                cellRender={(cell) => {
                                    return (
                                        <span
                                            onClick={() => navigate(`/setup/role/rights/${cell.data.id}`, { state: cell.data.name })}
                                            style={{ cursor: 'pointer', color: 'rgb(115, 103, 240)', fontWeight: 'bold' }}
                                        >
                                            {cell.data.name}
                                        </span>
                                    );
                                }}
                            />

                            <Column dataField="description" width={200} caption="Description" dataType="string" />
                            {/* <Column
                                dataField="status"
                                cellRender={(e) => {
                                    return (
                                        <Badge className="text-capitalize" color={status[e?.data?.status]?.color} pill>
                                            {status[e?.data?.status]?.title}
                                        </Badge>
                                    );
                                }}
                                caption="Status"
                                dataType="string"
                            >
                                <Lookup
                                    dataSource={[
                                        { id: 0, title: 'Inactive' },
                                        { id: 1, title: 'Active' }
                                    ]}
                                    valueExpr="id"
                                    displayExpr="title"
                                />
                            </Column> */}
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

            <RoleModal open={modal} handleModal={handleModal} data={roleData} getAllRole={getAllRole} />

            <DeleteModal open={deleteModal} title="Delete Role" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default Table;
