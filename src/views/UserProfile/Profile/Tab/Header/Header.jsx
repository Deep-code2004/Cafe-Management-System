// ** React Imports
import { Fragment, useState, useEffect, useRef } from 'react';

// ** React Router Dom
import { useNavigate } from 'react-router-dom';

// ** Icons Imports
import { AlignJustify, Info, Edit, Lock, Mail, Activity, Clock } from 'react-feather';
import { useDispatch, useSelector } from 'react-redux';

// ** Reactstrap Imports
import { Card, CardImg, Collapse, Navbar, Nav, NavItem, NavLink, Button, Input, Label, PopoverBody, Popover, Spinner } from 'reactstrap';
// ** Service Constant Import
import service from '@src/service/constant';
import { Icon } from '@iconify/react/dist/iconify.js';
import { deleteImage, deleteImageById, updateImage } from '../../store';
import DefaultAvatar from '../../../../../assets/images/avatars/default.jpg';

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// ** Common Delete Modal
import DeleteModal from '@components/delete-modal';
import { toast } from 'react-toastify';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { handleImageError } from '@src/utility/Utils';

const ProfileHeader = ({ toggle, active, loading }) => {
    // navigate object
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const profile = useSelector((state) => state.profile.vendorData);

    const userData = useSelector((state) => state.users?.selectedUser);

    // ** States
    const [data, setData] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [popoverOpen2, setPopoverOpen2] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [imageType, setImageType] = useState(null);

    const handleDeleteModal = () => {
        setDeleteModal(!deleteModal);
        setPopoverOpen(false);
        setPopoverOpen2(false);
    };

    const allowedType = ['image/png', 'image/jpeg', 'image/jpg'];
    // ** Function to handle Modal toggle

    const toggleNavbar = () => setIsOpen(!isOpen);

    const handleTabChange = (newTab) => {
        toggle(newTab);
    };

    const changeImage = async (e, id, type) => {
        const file = e.target.files[0];
        if (!file) {
            return;
        }
        if (file.size > 5242880) {
            toast.error('File size exceeds maximum limit 5 MB.');
            e.target.value = '';
            // setProfilePic(null);
            return;
        }
        if (file && !allowedType.includes(file.type)) {
            toast.error('Only .jpg, .jpeg, .png image formats are allowed.');
            e.target.value = '';
            // setProfilePic(null);
            return;
        }
        const formData = new FormData();
        if (type === 'coverImage') {
            formData.append('coverImage', file);
        } else if (type === 'profileImage') {
            formData.append('profileImage', file);
        }
        await dispatch(updateImage({ id, data: formData }))
            .unwrap()
            .then(() => {
                if (type === 'coverImage') {
                    setPopoverOpen2(false);
                } else {
                    setPopoverOpen(false);
                }
            });

        if (userData && userData?.id) {
            navigate(`/setup/user/profile/${userData?.id}`);
        } else if (profile) {
            navigate(`/profile`);
        }
    };

    const removeImage = async () => {
        try {
            if (userData && userData?.id) {
                const userId = userData?.id;

                await dispatch(deleteImageById({ id: userId, data: { imageType } }))
                    .unwrap()
                    .then(() => {
                        if (imageType === '2') {
                            setPopoverOpen2(false);
                        } else {
                            setPopoverOpen(false);
                        }
                    });
                navigate(`/setup/user/profile/${userId}`);
            } else {
                if (profile) {
                    await dispatch(deleteImage({ imageType }))
                        .unwrap()
                        .then(() => {
                            if (imageType === '2') {
                                setPopoverOpen2(false);
                            } else {
                                setPopoverOpen(false);
                            }
                        });
                    navigate(`/profile`);
                }
            }
        } catch (error) {
            console.error('Error removing image:', error);
        } finally {
            handleDeleteModal();
        }
    };

    useEffect(() => {
        const handleDocumentClick = (e) => {
            if (popoverOpen && !e.target.closest('#controlledPopover') && !e.target.closest('.popover-item') && e.target.type !== 'file') {
                setPopoverOpen(false);
            }
            if (
                popoverOpen2 &&
                !e.target.closest('#controlledPopover2') &&
                !e.target.closest('.popover-item') &&
                e.target.type !== 'file'
            ) {
                setPopoverOpen2(false);
            }
        };
        document.addEventListener('click', handleDocumentClick);
        return () => {
            document.removeEventListener('click', handleDocumentClick);
        };
    }, [popoverOpen, popoverOpen2]);

    useEffect(() => {
        if (profile) {
            setData(profile);
        }
    }, [profile]);

    return (
        <Fragment>
            <Card className="profile-header mb-2 ">
                <div className="profile-bg-img" style={{ position: 'relative' }}>
                    <div className="bg-img-btn-wrapper">
                        {/* <Button
                            outline
                            className="bg-img-btn d-flex align-items-center"
                            id="controlledPopover2"
                            size="sm"
                            style={{ fontWeight: 'bold', fontSize: '13px' }}
                            onClick={() => {
                                if (!data?.coverImage) {
                                    document.getElementById('coverImageInput').click();
                                } else {
                                    setPopoverOpen2(!popoverOpen2);
                                }
                            }}
                        >
                            <Icon icon="ion:camera" width={19} height={18} style={{ marginRight: '4px', marginBottom: '2px' }} />
                            Edit Cover Photo
                        </Button> */}

                        <Input
                            id="coverImageInput"
                            type="file"
                            onChange={(e) => {
                                e.preventDefault();
                                changeImage(e, data?.id, 'coverImage');
                            }}
                            hidden
                            accept="image/png, image/jpeg, image/jpg"
                        />

                        {data?.coverImage && (
                            <Popover
                                placement="left"
                                isOpen={popoverOpen2}
                                toggle={() => setPopoverOpen2(!popoverOpen2)}
                                hideArrow={true}
                                target="controlledPopover2"
                                className="custom-remove-popover-transition"
                            >
                                <PopoverBody className="d-flex flex-column p-0" style={{ borderRadius: '5px' }}>
                                    <Label role="button" className="mb-0 popover-item">
                                        <Icon icon="material-symbols:upload" width={18} height={18} />
                                        Upload a photo
                                        <Input
                                            type="file"
                                            onChange={(e) => {
                                                e.preventDefault();
                                                changeImage(e, data?.id, 'coverImage');
                                            }}
                                            hidden
                                            accept="image/png, image/jpeg, image/jpg"
                                        />
                                    </Label>

                                    <span
                                        className="popover-item"
                                        role="button"
                                        onClick={() => {
                                            setImageType('2');
                                            handleDeleteModal();
                                            // setPopoverOpen2(false);
                                        }}
                                    >
                                        <Icon icon="ph:trash" width={18} height={18} />
                                        Remove photo
                                    </span>
                                </PopoverBody>
                            </Popover>
                        )}
                    </div>

                    {loading ? (
                        <div style={{ width: '100%', height: '260px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <Spinner color="primary" style={{ width: '2rem', height: '2rem' }} />
                        </div>
                    ) : data?.coverImage ? (
                        <CardImg src={data.coverImage?.location} className="custom-cover-image-view" alt="User Cover Image" top />
                    ) : (
                        <CardImg
                            src="https://vuexy-react-cra.vercel.app/static/media/timeline.91041dd4.jpg"
                            className="custom-cover-image-view"
                            alt="Default Cover Image"
                            top
                        />
                    )}
                </div>

                <div className="profile-img-container d-flex align-items-center">
                    <div className="profile-image-container d-flex flex-column align-items-center">
                        {loading ? (
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                                className="profile-img"
                            >
                                <Spinner color="primary" style={{ width: '2rem', height: '2rem' }} />
                            </div>
                        ) : !data?.VendorStaff?.User?.profileImage?.location ? (
                            <div className="profile-img user-profile-img text-primary profile-image-view">
                                <img
                                    src={data?.logo?.location ? data.logo.location : DefaultAvatar}
                                    alt="Profile img"
                                    className="img-fluid"
                                    onError={handleImageError}
                                />
                            </div>
                        ) : (
                            <CardImg
                                className="profile-img  img-fluid custom-profile-image-view"
                                src={data?.VendorStaff?.User?.profileImage?.location}
                            />
                        )}

                        <div className="profile-img-btn-wrapper">
                            {/* <Button
                                color="white"
                                className="profile-img-btn d-flex align-items-center p-0"
                                outline
                                id="controlledPopover"
                                onClick={() => {
                                    if (!data?.profileImage?.location) {
                                        document.getElementById('profileImageInput').click();
                                    } else {
                                        setPopoverOpen(!popoverOpen);
                                    }
                                }}
                            >
                                <Icon icon="jam:camera" width={40} height={40} />
                            </Button> */}

                            <Input
                                id="profileImageInput"
                                type="file"
                                onChange={(e) => {
                                    e.preventDefault();
                                    changeImage(e, data?.id, 'profileImage');
                                }}
                                hidden
                                accept="image/png, image/jpeg, image/jpg"
                            />

                            {/* {data?.profileImage && (
                                <Popover
                                    placement="bottom"
                                    isOpen={popoverOpen}
                                    toggle={() => setPopoverOpen(!popoverOpen)}
                                    hideArrow={true}
                                    target="controlledPopover"
                                    className="custom-popover custom-remove-popover-transition"
                                >
                                    <PopoverBody className="d-flex flex-column p-0 " style={{ borderRadius: '5px' }}>
                                        <Label role="button" className="mb-0 popover-item">
                                            <Icon icon="material-symbols:upload" width={18} height={18} />
                                            Upload a photo
                                            <Input
                                                type="file"
                                                onChange={(e) => {
                                                    e.preventDefault();
                                                    changeImage(e, data?.id, 'profileImage');
                                                }}
                                                hidden
                                                accept="image/png, image/jpeg, image/jpg"
                                            />
                                        </Label>
                                        <span
                                            className="popover-item"
                                            role="button"
                                            onClick={() => {
                                                setImageType('1');
                                                handleDeleteModal();
                                            }}
                                        >
                                            <Icon icon="ph:trash" width={18} height={18} />
                                            Remove photo
                                        </span>
                                    </PopoverBody>
                                </Popover>
                            )} */}
                        </div>
                    </div>
                    {!loading ? (
                        <div className="profile-title custom-profile">
                            <h2>{data?.Business?.name}</h2>
                            <p>{data?.name}</p>
                        </div>
                    ) : (
                        <div className="profile-title ms-3" style={{ marginBottom: '25px' }}>
                            <Skeleton height={30} width={200} />
                            <Skeleton height={20} width={150} style={{ marginTop: '15px' }} />
                        </div>
                    )}
                </div>

                <div className="profile-header-nav">
                    <Navbar container={false} className="justify-content-start justify-content-md-between w-100" expand="md" light>
                        {/* <Button color="" className="btn-icon navbar-toggler" onClick={toggleNavbar}>
                            <AlignJustify size={21} />
                        </Button> */}
                        {/* <Collapse isOpen={isOpen} navbar> */}
                        {/* <div className="profile-tabs d-flex justify-content-between flex-wrap mt-1 mt-md-0"> */}
                        <div className="custom-nav-menu w-100">
                            <PerfectScrollbar>
                                <Nav className="mb-0" pills style={{ paddingBottom: '0' }}>
                                    <NavItem>
                                        <NavLink active={active === 'about'} onClick={() => handleTabChange('about')}>
                                            <Info className="me-50" size={18} />
                                            <span className="fw-bold">About</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'service'} onClick={() => handleTabChange('service')}>
                                            <Icon icon="material-symbols:local-laundry-service-outline" width={18} height={18} />

                                            <span className="fw-bold">Services</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'hours'} onClick={() => handleTabChange('hours')}>
                                            <Icon icon="fluent-mdl2:date-time-12" width={18} height={18} />
                                            <span className="fw-bold">Business Hours</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'documents'} onClick={() => handleTabChange('documents')}>
                                            <Icon icon="icons8:document" width={18} height={18} />

                                            <span className="fw-bold">Documents</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'riders'} onClick={() => handleTabChange('riders')}>
                                            <Icon icon="fa6-solid:person-biking" width={18} height={18} />
                                            <span className="fw-bold">Riders</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'gallery'} onClick={() => handleTabChange('gallery')}>
                                            <Icon icon="solar:gallery-outline" width={18} height={18} />
                                            <span className="fw-bold">Gallery</span>
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink active={active === 'review'} onClick={() => handleTabChange('review')}>
                                            <Icon icon="carbon:review" width={18} height={18} />
                                            <span className="fw-bold">Review</span>
                                        </NavLink>
                                    </NavItem>
                                </Nav>
                            </PerfectScrollbar>
                        </div>

                        {/* </div> */}
                        {/* </Collapse> */}
                    </Navbar>
                </div>
            </Card>
            <DeleteModal
                open={deleteModal}
                title={imageType == '1' ? 'Delete Profile Image' : 'Delete Cover Image'}
                handleModal={handleDeleteModal}
                deleteFunction={removeImage}
            />
        </Fragment>
    );
};

export default ProfileHeader;
