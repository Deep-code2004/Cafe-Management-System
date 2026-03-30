// ** React Imports
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// ** Custom Components
import Avatar from '@components/avatar';

// ** Utils
import { isUserLoggedIn } from '@utils';

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux';
import { handleLogout } from '@store/authentication';

// ** Third Party Components
import { User, Power, Key, Edit2 } from 'react-feather';

// ** Reactstrap Imports
import {
    UncontrolledDropdown,
    DropdownMenu,
    DropdownToggle,
    DropdownItem,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter
} from 'reactstrap';

// Service Constant Import
import service from '@src/service/constant';

// secure ls
import { secureGet } from '@src/service/secureLs';
import { handleSessionLogout } from '../../../../redux/authentication';

import { userNameInitials } from '../../../../utility/Utils';
import SelectRoleModal from '@src/views/Authentication/SelectRoleModal';
import { permissonbyRoleId } from '@store/authentication';

const UserDropdown = () => {
    // ** Store Vars
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const auth = useSelector((state) => state?.auth);
    const profile = useSelector((state) => state.profile.profile);

    // ** State
    const [userData, setUserData] = useState(null);
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);

    //** ComponentDidMount
    useEffect(() => {
        if (isUserLoggedIn() !== null) {
            // setUserData(JSON.parse(localStorage.getItem('userData')));
            setUserData(secureGet('userData'));
        }
    }, []);

    let userNameData = userNameInitials(auth?.userData?.fullName || auth?.userData?.userData?.fullName);

    //** Vars
    const userAvatar = profile?.profileImage && service.API_URL + '/' + profile?.profileImage;
    const userAvatar2 = (auth?.userData?.profileImage || auth?.userData?.userData?.profileImage) && service.API_URL + '/' + (auth?.userData?.profileImage || auth?.userData?.userData?.profileImage);

    // Support both old and new role array structures
    const innerUser = auth?.userData?.userData;
    const roleString = innerUser?.roles?.[0]?.role?.roleName || innerUser?.Roles?.[0]?.Role?.name || 'Admin';
    const roleIdRef = innerUser?.roles?.[0]?.roleId || innerUser?.Roles?.[0]?.role || innerUser?.currentRoleId;

    useEffect(() => {
        if (roleIdRef) {
            dispatch(permissonbyRoleId(roleIdRef));
        }
    }, [roleIdRef]);
    return (
        <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
            <Modal isOpen={modal} toggle={toggle}>
                <ModalHeader toggle={toggle}>Select Role</ModalHeader>
                <ModalBody>
                    <SelectRoleModal setModal={setModal} />
                </ModalBody>
            </Modal>
            <DropdownToggle href="/" tag="a" className="nav-link dropdown-user-link" onClick={(e) => e.preventDefault()}>
                <div className="user-nav d-sm-flex d-none">
                    <span className="user-name fw-bold">{(auth?.userData?.fullName || auth?.userData?.userData?.fullName) || 'John Doe'}</span>
                    <span className="user-status">{roleString}</span>
                </div>
                {userAvatar ? (
                    <Avatar img={userAvatar} imgHeight="40" imgWidth="40" status="online" />
                ) : userAvatar2 ? (
                    <Avatar img={userAvatar2} imgHeight="40" imgWidth="40" status="online" />
                ) : (
                    <div className="user-profile-name">
                        <div className="user-initials text-primary">{userNameData}</div>
                    </div>
                )}
            </DropdownToggle>
            <DropdownMenu end>
                <DropdownItem
                    tag={Link}
                    to="/pages/profile"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/profile');
                    }}
                >
                    <User size={14} className="me-75" />
                    <span className="align-middle">Profile</span>
                </DropdownItem>{' '}
                <DropdownItem
                    tag={Link}
                    to="/pages/profile"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/profile/change-password');
                    }}
                >
                    <Key size={14} className="me-75" />
                    <span className="align-middle">Change Password</span>
                </DropdownItem>
                <DropdownItem to="/" onClick={toggle}>
                    <Edit2 size={14} className="me-75" />
                    <span className="align-middle">Change Current Role</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/login"
                    onClick={async () => {
                        (await dispatch(handleSessionLogout()), dispatch(handleLogout()));
                    }}
                >
                    <Power size={14} className="me-75" />
                    <span className="align-middle">Logout</span>
                </DropdownItem>
            </DropdownMenu>
        </UncontrolledDropdown>
    );
};

export default UserDropdown;
