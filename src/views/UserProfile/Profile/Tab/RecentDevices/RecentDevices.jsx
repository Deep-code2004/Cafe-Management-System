import { Icon } from '@iconify/react/dist/iconify.js';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, Col, Row, Badge, Label } from 'reactstrap';
import { deleteSession, deleteSessionInBulk, getRecentDevices } from '../../store';
import { useParams } from 'react-router-dom';
import DeleteModal from '@components/delete-modal';
import RecentDevicesShimmer from './RecentDevicesShimmer';
import { useSkin } from '@hooks/useSkin';
import ReactPaginate from 'react-paginate';

// ** Third Party Components
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import moment from 'moment';
import { toast } from 'react-toastify';
import { ChevronDown } from 'react-feather';
import DataTable from 'react-data-table-component';
import { confirmationSwal } from '@src/@core/components/alerts/Swal';

const RecentDevices = ({ active }) => {
    const MySwal = withReactContent(Swal);
    const deviceData = useSelector((state) => state?.profile?.recentDevices);
    const [isLoading, setIsLoading] = useState(false);
    const [ltOneDay, setLtOneDay] = useState(false);
    const [selectAllChecked, setSelectAllChecked] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    let itemsPerPage = 10;
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = deviceData?.length > 0 && deviceData?.slice(startIndex, endIndex);
    const handlePagination = (page) => setCurrentPage(page.selected);

    const dispatch = useDispatch();
    const { id } = useParams();
    const { skin } = useSkin();

    const [checkboxStates, setCheckboxStates] = useState(new Array(deviceData.length).fill(false));

    // Update checkbox states when deviceData changes
    useEffect(() => {
        setCheckboxStates(new Array(deviceData.length).fill(false));
    }, [deviceData]);

    const handleSelectAll = (e) => {
        const checked = e.target.checked;
        setSelectAllChecked(checked);
        setCheckboxStates(new Array(deviceData.length).fill(checked));
    };

    const handleCheckbox = (index) => {
        const updatedStates = [...checkboxStates];
        updatedStates[index] = !updatedStates[index];
        setCheckboxStates(updatedStates);
        setSelectAllChecked(updatedStates.every((state) => state));
    };

    const InactiveTime = ({ activeDate }) => {
        const now = new Date();
        const past = new Date(activeDate);
        const diffInMs = now - past;

        const seconds = Math.floor(diffInMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days >= 1) {
            return `Inactive for more than ${days} days`;
        }
    };

    const showIcon = (activeDate) => {
        const now = new Date();
        const past = new Date(activeDate);
        const diffInMs = now - past;

        const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        return days >= 1;
    };

    const handleConfirmCancel = async (deleteId) => {
        return await confirmationSwal({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Logout it!',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-danger ms-1'
            },
            buttonsStyling: false
        }).then(async function (result) {
            if (result.isConfirmed) {
                await dispatch(deleteSession(deleteId))
                    .unwrap()
                    .then(async (res) => {
                        await dispatch(getRecentDevices({ id: id }));
                    })
                    .catch((err) => {
                        console.log('err', err);
                    });
            }
        });
    };

    // const handleSelectAll = (e) => {
    //     if (e.target.checked) {
    //         const allIds = data.map((item) => String(item.id));
    //         setItemStates(allIds);
    //         setValue('permission', allIds);
    //         setSelectAllChecked(true);
    //     } else {
    //         setItemStates([]);
    //         setValue('permission', []);
    //         setSelectAllChecked(false);
    //     }
    // };

    const handleLogout = async (deleteIds) => {
        const result = await confirmationSwal({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Logout it!',
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-danger ms-1'
            },
            buttonsStyling: false
        });

        const deleteData = {
            userSessionIds: deleteIds
        };

        if (result.isConfirmed) {
            try {
                await dispatch(deleteSessionInBulk(deleteData));
                await dispatch(getRecentDevices({ id: id }));
            } catch (err) {
                console.log('err', err);
            }
        }
    };

    // const handleCheckedIds = () => {
    //     const checkedIds = deviceData.map((item, index) => (checkboxStates[index] ? item.id : null)).filter(Boolean);
    //     handleLogout(checkedIds);
    // };

    const handleCheckedIds = () => {
        const checkedIds = deviceData.map((item, index) => (checkboxStates[index] ? item.id : null)).filter(Boolean);

        if (checkedIds.length === 0) {
            toast.warning('Please select a session.');
        } else {
            handleLogout(checkedIds);
        }
    };

    // const handleCheckedIds = async () => {
    //     const checkedIds = deviceData
    //         .map((item, index) => (checkboxStates[index] ? item.id : null))
    //         .filter(Boolean);
    //     if (checkedIds.length === 0) {
    //         toast.warning('Please select a session.');
    //     } else {
    //         const result = await MySwal.fire({
    //             title: 'Are you sure?',
    //             text: "You won't be able to revert this!",
    //             icon: 'warning',
    //             showCancelButton: true,
    //             confirmButtonText: 'Yes, delete all sessions!',
    //             customClass: {
    //                 confirmButton: 'btn btn-primary',
    //                 cancelButton: 'btn btn-danger ms-1',
    //             },
    //             buttonsStyling: false,
    //         });

    //         if (result.isConfirmed) {
    //             try {
    //                 await dispatch(deleteAllSessions(checkedIds)).unwrap(); // Call your deleteAllSessions API here
    //                 await dispatch(getRecentDevices({ id: id })); // Refresh devices after deletion
    //                 toast.success('Sessions deleted successfully!'); // Show success message
    //             } catch (err) {
    //                 console.log('err', err);
    //                 toast.error('Failed to delete sessions.'); // Show error message
    //             }
    //         }
    //     }
    // };

    const getAllDevices = async () => {
        await dispatch(getRecentDevices({ id: id }));
        setIsLoading(false);
    };
    useEffect(() => {
        if (active == 'recent-devices') {
            setIsLoading(true);
            getAllDevices();
        }
    }, [active]);

    return (
        <>
            {isLoading ? (
                <RecentDevicesShimmer />
            ) : (
                <>
                    {deviceData?.length == 0 ? (
                        <Card>
                            <CardHeader
                                style={{ height: '320px' }}
                                className="d-block p-1 d-flex align-items-center justify-content-center"
                            >
                                <h4>No Data Found</h4>
                            </CardHeader>
                        </Card>
                    ) : (
                        <Card>
                            <CardHeader className="d-block pb-0 pt-1">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <span className="header-label dark-mode" style={{ fontSize: '16px' }}>
                                            Where you're signed in
                                        </span>
                                        <p
                                            style={{
                                                fontSize: '13px',

                                                width: '830px',
                                                marginBottom: '7px',
                                                color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b'
                                            }}
                                        >
                                            You're signed in to you account on these devices.
                                        </p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardBody>
                                <Row className="border-bottom">
                                    {/* <div className="d-flex justify-content-between"> */}
                                    {/* <p style={{ fontSize: '13px', color: '#6e6b7b', width: '830px', marginBottom: '7px' }}>
                                        You're signed in to you account on these devices
                                    </p> */}

                                    {/* <div className="d-flex mb-1" onClick={handleCheckedIds}>
                                            <Button
                                                className="delete-text"
                                                color="primary"
                                                style={{ marginLeft: '3px', fontSize: '15px', color: '#e04343' }}
                                            >
                                                Logout
                                            </Button>
                                        </div> */}
                                    {/* </div> */}
                                </Row>
                                <div className="d-flex mt-1 align-items-center justify-content-between gap-1">
                                    <div className="form-check justify-content-start">
                                        <input
                                            id="selectAll"
                                            type="checkbox"
                                            className="form-check-input"
                                            onChange={handleSelectAll}
                                            checked={selectAllChecked}
                                            style={{ marginLeft: '-15px' }}
                                        />
                                        <Label
                                            className="form-check-label "
                                            for="selectAll"
                                            style={{ fontWeight: '600', marginLeft: '6px', color: skin === 'dark' ? '#ffffff' : '#000000' }}
                                        >
                                            {selectAllChecked ? 'Uncheck All' : 'Check All'}
                                        </Label>
                                    </div>
                                    <Button
                                        className="d-flex align-items-center"
                                        color="danger"
                                        outline
                                        onClick={handleCheckedIds}
                                        size="sm"
                                    >
                                        <Icon height={17} width={17} color="#e04343" icon="ri:logout-box-r-line" />
                                        <span className="delete-text" style={{ marginLeft: '3px', fontSize: '14px', color: '#e04343' }}>
                                            Logout All
                                        </span>
                                    </Button>
                                </div>
                                <Row style={{ margin: '0px' }} className="session-border mt-1 mb-2">
                                    {currentItems.length > 0 &&
                                        currentItems?.map((item, index) => (
                                            <Col
                                                className="d-flex align-items-center justify-content-between p-0 pe-1"
                                                sm="12"
                                                lg="12"
                                                xl="12"
                                            >
                                                <div
                                                    style={{ padding: item?.os?.includes('iOS') ? '15px 0 15px 10px' : '10px 0 10px 10px' }}
                                                    className="d-flex align-items-center gap-1"
                                                >
                                                    <div className="form-check">
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            checked={checkboxStates[index]}
                                                            onChange={() => handleCheckbox(index)}
                                                        />
                                                    </div>
                                                    <Icon
                                                        icon={
                                                            item?.os?.includes('Windows')
                                                                ? 'cbi:laptop-windows-alt'
                                                                : item?.os?.includes('Android')
                                                                  ? 'material-symbols-light:phone-android-rounded'
                                                                  : item?.os?.includes('Mac')
                                                                    ? 'cbi:imac'
                                                                    : item?.os?.includes('iOS')
                                                                      ? 'wpf:iphone'
                                                                      : 'material-symbols:device-unknown-outline'
                                                        }
                                                        style={{ paddingTop: item?.os?.includes('iOS') ? '-10px' : '0px' }}
                                                        width={
                                                            item?.os?.includes('Windows')
                                                                ? 60
                                                                : item?.os?.includes('Android')
                                                                  ? 60
                                                                  : item?.os?.includes('Mac')
                                                                    ? 60
                                                                    : item?.os?.includes('iOS')
                                                                      ? 60
                                                                      : 50
                                                        }
                                                        height={
                                                            item?.os?.includes('Windows')
                                                                ? 60
                                                                : item?.os?.includes('Android')
                                                                  ? 60
                                                                  : item?.os?.includes('Mac')
                                                                    ? 60
                                                                    : item?.os?.includes('iOS')
                                                                      ? 50
                                                                      : 50
                                                        }
                                                    />
                                                    <div className="d-flex flex-column gap-0 text-black">
                                                        <span
                                                            className="fw-bolder"
                                                            style={{ color: skin === 'dark' ? '#ffffff' : '#000000' }}
                                                        >
                                                            {item?.os} {item?.isActive ? <Badge color="light-success">Current</Badge> : ''}
                                                        </span>
                                                        <span>
                                                            {
                                                                <Icon
                                                                    height={15}
                                                                    icon={
                                                                        item?.browser?.includes('Chrome')
                                                                            ? 'logos:chrome'
                                                                            : item?.browser?.includes('Edge')
                                                                              ? 'logos:microsoft-edge'
                                                                              : item?.browser?.includes('Safari')
                                                                                ? 'logos:safari'
                                                                                : item?.browser?.includes('Firefox')
                                                                                  ? 'logos:firefox'
                                                                                  : item?.browser?.includes('opera')
                                                                                    ? 'logos:opera'
                                                                                    : ''
                                                                    }
                                                                />
                                                            }
                                                            <span style={{ color: skin === 'dark' ? '#b4b7bd' : '#000000' }}>
                                                                {item.browser?.split('/')[0]}
                                                            </span>
                                                            {/* {item.ip ? ',' : ''}
                                                            {item.ip} */}
                                                            {item.createdAt ? (
                                                                <Icon
                                                                    style={{
                                                                        marginBottom: '3px',
                                                                        marginLeft: '5px',
                                                                        marginRight: '5px'
                                                                    }}
                                                                    color="#6c717f"
                                                                    height={13}
                                                                    icon="icon-park-outline:dot"
                                                                ></Icon>
                                                            ) : (
                                                                ''
                                                            )}
                                                            <span style={{ color: skin === 'dark' ? '#b4b7bd' : '#000000' }}>
                                                                {moment(item?.createdAt).format('LLL')}
                                                            </span>
                                                            {/* {item.createdAt ? ',' : ''} {<Session createdAt={item?.createdAt} />}  */}
                                                            <br />
                                                            {item?.isActive ? (
                                                                ''
                                                            ) : (
                                                                <div>
                                                                    {showIcon(item?.activeDate) && (
                                                                        <>
                                                                            <Icon
                                                                                height={16}
                                                                                color="#f0a12f"
                                                                                icon="gravity-ui:circle-exclamation-fill"
                                                                                style={{
                                                                                    marginRight: '3px',
                                                                                    marginBottom: '2px'
                                                                                }}
                                                                            />
                                                                            <span
                                                                                style={{
                                                                                    color: '#6c717f',
                                                                                    fontWeight: '500'
                                                                                }}
                                                                            >
                                                                                <InactiveTime activeDate={item?.activeDate} />
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>

                                                <Button.Ripple
                                                    className="d-flex align-items-center"
                                                    color="flat-danger"
                                                    onClick={() => handleConfirmCancel(item?.id)}
                                                    // onClick={() => handleDeleteModal(item?.id)}
                                                    size="sm"
                                                >
                                                    <div>
                                                        {/* <Trash2 color="#e04343" height={16} /> */}
                                                        <Icon height={17} width={17} color="#e04343" icon="ri:logout-box-r-line" />
                                                    </div>

                                                    <span
                                                        className="delete-text"
                                                        style={{ marginLeft: '3px', fontSize: '15px', color: '#e04343' }}
                                                    >
                                                        Logout
                                                    </span>
                                                </Button.Ripple>
                                            </Col>
                                        ))}
                                </Row>
                                {deviceData && deviceData?.length !== 0 && (
                                    <ReactPaginate
                                        previousLabel=""
                                        nextLabel=""
                                        forcePage={currentPage}
                                        onPageChange={handlePagination}
                                        pageCount={Math.ceil(deviceData?.length / itemsPerPage) || 1}
                                        breakLabel={'...'}
                                        pageRangeDisplayed={1}
                                        marginPagesDisplayed={2}
                                        activeClassName="active"
                                        pageClassName="page-item"
                                        breakClassName="page-item"
                                        nextLinkClassName="page-link"
                                        pageLinkClassName="page-link"
                                        breakLinkClassName="page-link"
                                        previousLinkClassName="page-link"
                                        nextClassName="page-item next-item"
                                        previousClassName="page-item prev-item"
                                        containerClassName={
                                            'pagination justify-content-center pagination-separated mb-0 react-paginate separated-pagination pagination-md'
                                        }
                                    />
                                )}
                            </CardBody>
                        </Card>
                    )}
                </>
            )}
        </>
    );
};

export default RecentDevices;
