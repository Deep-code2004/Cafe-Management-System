// ** React Imports
import React, { Fragment, useState, useEffect, useRef } from 'react';

// ** React Router Dom
import { useNavigate } from 'react-router-dom';

// ** Feather Icons
import { Plus, Edit, Trash2, Check, X, Key } from 'react-feather';

// ** Reactstrap Imports
import { Card, Input, Label, Button, CardTitle, CardHeader, Badge, CardBody, Row } from 'reactstrap';

import { useDispatch, useSelector } from 'react-redux';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';

import { deleteUser, getUser, updateStatus, removeSelectedUser } from '../store';

// ** Excel Export
import { ExcelExport, parsePhoneNumber, isNotEmpty, CommonGridColumns, handleImageError } from '@utils';

// ** Service Constant Import
import service from '@src/service/constant';

// Dev Express Imports
import DataGrid from 'devextreme-react/data-grid';

import ImageViewModal from './ImageViewModal';

import {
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
    LoadPanel
} from 'devextreme-react/data-grid';
import PasswordModal from './PasswordModal';
import { handleLogin } from '@store/authentication';
import { changeOriginToken } from '../../../../redux/authentication';
import { Icon } from '@iconify/react/dist/iconify.js';
import { useSkin } from '@hooks/useSkin';
import CustomStore from 'devextreme/data/custom_store';
// DataGrid Skeleton Import
import DataGridSkeleton from '@components/data-grid-skeleton';
import { permissions } from '@src/utility/permisson';

const Table = () => {
    // userdata
    // const users=useSelector((state)=>state.users.data);
    // console.log(users);

    // navigate object
    const navigate = useNavigate();

    // dispatch object
    const dispatch = useDispatch();
    const { skin } = useSkin();

    // ** DataGrid reference
    const dataGrid = useRef(null);
    // States
    const users = useSelector((state) => state.users.data);
    const [dataStore, setDataStore] = useState();
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState();
    const [resetModal, setResetModal] = useState(false);
    const [resetPassword, setResetPassword] = useState({});
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedInitials, setSelectedInitials] = useState(null);

    // Open Form
    const handleOpenForm = () => {
        navigate('/setup/user/add');
    };

    // Toggle Delete Modal
    const handleDeleteModal = (id) => {
        id ? setDeleteId(id) : setDeleteId(null);
        setDeleteModal(!deleteModal);
        dispatch(getUser());
    };

    const handlePasswordModal = (data) => {
        if (data) {
            setResetPassword(data);
        } else {
            setResetPassword({});
        }
        setResetModal(!resetModal);
    };

    // delete user
    const deleteFunction = async () => {
        console.log('deleteId', deleteId);
        return await dispatch(deleteUser(deleteId))
            .unwrap()
            .then((res) => {
                handleDeleteModal();
            })
            .catch((err) => {});
    };

    const status = {
        1: { color: 'light-success', title: 'Active' },
        0: { color: 'light-danger', title: 'Inactive' }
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

    const filterBuilderPopupPosition = {
        of: window,
        at: 'top',
        my: 'top',
        offset: { y: 10 }
    };
    const pageSizes = [10, 25, 50, 100];

    // Get All Users api
    const getAllUsers = async () => {
        setLoading(true);
        await dispatch(getUser())
            .unwrap()
            .then((res) => {
                dispatch(removeSelectedUser());
                setDataStore(res);
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.log(err, 'err');
            });
    };

    const handleUsersData = async (userId) => {
        navigate(`/setup/user/profile/` + userId);
    };

    // status change api
    const statusChange = async (id) => {
        dispatch(updateStatus(id));
    };

    const permissionSlice = useSelector((state) => state?.auth.userData);
    const canView = (id) => {
        if (id) {
            return permissionSlice?.permissionsId.includes(String(id));
        }
    };

    useEffect(() => {
        getAllUsers();
    }, []);

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle className="d-flex align-items-center header-label" tag="h4">
                            <Icon icon="tdesign:user-list" className="icon-color" width={25} height={25} />
                            &nbsp;<span className="margin-3">User(s)</span>
                        </CardTitle>
                        {canView(permissions.USER_CREATE) ? (
                            <div>
                                <Button color="primary" onClick={handleOpenForm}>
                                    <Plus size={15} />
                                    <span className="align-middle ms-50">Add User</span>
                                </Button>
                            </div>
                        ) : null}
                    </div>
                </CardHeader>

                <CardBody>
                    <Row className="border-bottom">
                        <p
                            style={{
                                fontSize: '15px',
                                color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                width: '830px',
                                marginBottom: '7px'
                            }}
                        >
                            Effective user management means providing the right level of access and control, ensuring that every user can
                            perform their role efficiently
                        </p>
                    </Row>
                    {/* <hr /> */}
                    {loading ? (
                        <DataGridSkeleton rows={11} cols={11} />
                    ) : (
                        <DataGrid
                            dataSource={users}
                            showBorders={true}
                            autoExpandAll={true}
                            columnAutoWidth={true}
                            allowColumnReordering={true}
                            allowColumnResizing={true}
                            onExporting={(e) => ExcelExport(e)}
                            ref={dataGrid}
                            className="data-grid-min-height"
                        >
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
                                dataField="actions"
                                type="buttons"
                                cssClass="p-0"
                                allowReordering={false}
                                allowResizing={false}
                                allowExporting={false}
                                cellRender={(row) => {
                                    const isHidden = row.data.Role?.isHidden;
                                    return (
                                        <>
                                            {!isHidden &&
                                                (canView(permissions.USER_UPDATE) ? (
                                                    <Button.Ripple
                                                        className="btn-icon rounded-circle"
                                                        color="flat-warning"
                                                        onClick={() => {
                                                            navigate('/setup/user/edit/' + row.data.id);
                                                        }}
                                                        icon="edit"
                                                    >
                                                        <Edit size={17} />
                                                    </Button.Ripple>
                                                ) : null)}
                                            {!isHidden &&
                                                (canView(permissions.USER_DELETE) ? (
                                                    <Button.Ripple
                                                        className="btn-icon rounded-circle"
                                                        color="flat-danger"
                                                        onClick={(e) => {
                                                            handleDeleteModal(row?.data?.id);
                                                        }}
                                                    >
                                                        <Trash2 size={17} />
                                                    </Button.Ripple>
                                                ) : null)}

                                            {/* <Button.Ripple
                                                className="btn-icon rounded-circle"
                                                color="flat-info"
                                                onClick={() => handlePasswordModal(row.data.id)}
                                            >
                                                <Key size={17} />
                                            </Button.Ripple> */}
                                        </>
                                    );
                                }}
                            />

                            {/* <Column
                                caption="Switch"
                                allowReordering={false}
                                allowResizing={false}
                                allowExporting={false}
                                cellRender={(cell) => {
                                    return (
                                        <>
                                            <div className="d-flex">
                                                <div className="form-switch form-check-success">
                                                    <Input
                                                        type="switch"
                                                        defaultChecked={cell?.data?.status == '1' ? true : false}
                                                        id={cell?.data?.id}
                                                        name={cell?.data?.id}
                                                        onChange={() => {
                                                            statusChange(cell?.data?.id);
                                                        }}
                                                    />
                                                    <CustomLabel htmlFor={cell?.data?.id} />
                                                </div>
                                            </div>
                                        </>
                                    );
                                }}
                            /> */}

                            <Column
                                dataField="fullName"
                                caption="Name"
                                dataType="string"
                                width={200}
                                cellRender={(cellData) => {
                                    const user = cellData.data;
                                    const imageUrl = user?.profilePhotoUrl || null;
                                    
                                    const nameParts = user?.fullName?.split(' ') || [];
                                    const firstInitial = nameParts[0]?.[0] || '';
                                    const lastInitial = nameParts.length > 1 ? nameParts[nameParts.length - 1]?.[0] : '';
                                    const initials = `${firstInitial}${lastInitial}`.toUpperCase() || 'U';

                                    return (
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            {imageUrl && imageUrl !== 'null' ? (
                                                <img
                                                    src={imageUrl}
                                                    alt={user.fullName}
                                                    className="custom-profile-image"
                                                    onClick={() => {
                                                        setSelectedImage(imageUrl);
                                                        setSelectedInitials(null);
                                                        setModal(true);
                                                    }}
                                                    onError={handleImageError}
                                                />
                                            ) : (
                                                <div
                                                    className="custom-profile-no-image text-primary"
                                                    onClick={() => {
                                                        setSelectedInitials(initials);
                                                        setSelectedImage(null);
                                                        setModal(true);
                                                    }}
                                                >
                                                    {initials}
                                                </div>
                                            )}

                                            <span
                                                style={{ color: '#0e4d90', fontWeight: 'bold', cursor: 'pointer' }}
                                                onClick={() => handleUsersData(user.id)}
                                            >
                                                {user.fullName}
                                            </span>
                                        </div>
                                    );
                                }}
                            />

                            <Column
                                caption="Mobile No"
                                dataField="phoneNumber"
                            />
                            <Column dataField="email" caption="Email" dataType="string" />
                            <Column dataField="kycVerified" caption="KYC" dataType="boolean" />
                            <Column dataField="trustScore" caption="Trust Score" dataType="string" alignment="center" />
                            <Column dataField="lastActiveAt" caption="Last Active" dataType="datetime" format="dd/MMM/yyyy HH:mm" />

                            {CommonGridColumns({ createdAt: false, createdBy: true, updatedAt: true, updatedBy: true })}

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
            <ImageViewModal open={modal} handleModal={() => setModal(false)} imageUrl={selectedImage} initials={selectedInitials} />
            <PasswordModal open={resetModal} handleModal={handlePasswordModal} PasswordData={resetPassword} />
            <DeleteModal open={deleteModal} title="Delete User" handleModal={handleDeleteModal} deleteFunction={deleteFunction} />
        </Fragment>
    );
};

export default Table;
