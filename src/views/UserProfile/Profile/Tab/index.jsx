// ** React Imports
import { Fragment, useState, useEffect } from 'react';

// ** Reactstrap Imports
import { Row, Col, TabPane, TabContent } from 'reactstrap';

// ** React Router Dom
import { useParams } from 'react-router-dom';

// ** Demo Components
import ProfileAbout from './About/About';
import ProfileHeader from './Header/Header';
import ChangePassword from './Security/index';
import Service from './Services/index';
import Document from './Document/index';
import Gallery from './Gallery/index';
import Hours from './Hours/index';

// ** Styles
import '@styles/react/pages/page-profile.scss';
import { useDispatch } from 'react-redux';
import {
    getActivity,
    getGalleryOptions,
    getProfileData,
    getRiderOptions,
    getServiceOptions,
    getTimeSlot,
    getVendorData,
    removeProfileData,
    verifyEmailChange
} from '../store';
import { getUserById, removeSelectedUser } from '../../../Setup/User/store';
import EmailChange from './ChangeEmail/ChangeEmail';
import RecentDevices from './RecentDevices/RecentDevices.jsx';
import { Icon } from '@iconify/react/dist/iconify.js';
import Riders from './Riders';
import Review from './Review';

const Profile = () => {
    // ** Hooks
    const dispatch = useDispatch();

    // ** useparems
    const { id } = useParams();

    // ** States
    const [active, setActive] = useState('about');
    const [loading, setLoading] = useState(false);

    const toggle = (tab) => {
        if (active !== tab) {
            setActive(tab);
        }
    };

    const getUserDataById = async (id) => {
        setLoading(true);
        await dispatch(getUserById(id))
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.error('err: ', err);
            });
    };

    const removeProfile = async () => {
        await dispatch(removeProfileData());
    };

    const removeUserData = async () => {
        await dispatch(removeSelectedUser());
    };

    return (
        <Fragment>
            <div id="user-profile">
                <Row>
                    <Col sm="12">
                        <ProfileHeader toggle={toggle} active={active} loading={loading} />
                    </Col>
                </Row>
                <TabContent className="py-50" activeTab={active}>
                    <TabPane tabId="about">
                        <ProfileAbout active={active} />
                    </TabPane>
                    <TabPane tabId="service">
                        <Service active={active} />
                    </TabPane>
                    <TabPane tabId="hours">
                        <Hours active={active} />
                    </TabPane>
                    <TabPane tabId="documents">
                        <Document active={active} />
                    </TabPane>
                    <TabPane tabId="riders">
                        <Riders active={active} />
                    </TabPane>
                    <TabPane tabId="gallery">
                        <Gallery active={active} />
                    </TabPane>
                    <TabPane tabId="review">
                        <Review active={active} />
                    </TabPane>
                </TabContent>
            </div>
        </Fragment>
    );
};

export default Profile;
