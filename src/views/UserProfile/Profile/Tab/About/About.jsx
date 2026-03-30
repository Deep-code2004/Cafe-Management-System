// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from 'reactstrap';
import AboutShimmer from './AboutShimmer';
import { Fragment, useState, useEffect } from 'react';
import { Edit, Info } from 'react-feather';
import ProfileModal from './Modal';
import { useSkin } from '@hooks/useSkin';
import { parsePhoneNumber } from '@src/utility/Utils';
import { getVendorData } from '../../store';

const ProfileAbout = ({ active }) => {
    const profile = useSelector((state) => state.profile.vendorData);
    const userData = useSelector((state) => state.users?.selectedUser);
    const { skin } = useSkin();
    const dispatch = useDispatch();

    // ** States
    const [data, setData] = useState({});
    const [modal, setModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const gender = [
        { value: 1, label: 'Male' },
        { value: 2, label: 'Female' },
        { value: 3, label: 'Other' }
    ];

    const getProfile = async () => {
        setLoading(true);
        await dispatch(getVendorData())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.error('err: ', err);
            });
    };

    const handleModal = () => {
        setModal(!modal);
    };
    // Function to get the gender label based on value
    const getGenderLabel = (value) => {
        const found = gender.find((g) => g.value == value);
        return found ? found.label : 'Unknown'; // Return 'Unknown' if no match is found
    };

    useEffect(() => {
        if (profile) {
            setData(profile);
        }
    }, [profile]);

    useEffect(() => {
        if (active === 'about' && !isDataLoaded) {
            getProfile();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);
    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center w-100">
                            <Info className="me-50 text-primary" size={18} />
                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                About
                            </span>
                        </div>
                    </CardHeader>

                    <CardBody>
                        <Row className="border-bottom">
                            <p
                                style={{
                                    fontSize: '13px',
                                    color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                    width: '830px',
                                    marginBottom: '7px'
                                }}
                            >
                                View the information associated with your profile.
                            </p>
                        </Row>
                        <div className="divider divider-start" style={{ marginTop: '20px' }}>
                            <div
                                style={{ color: 'black', fontSize: '14px', fontWeight: 'bold', color: '#757575' }}
                                className="divider-text"
                            >
                                Personal Information
                            </div>
                        </div>
                        <Row className="mt-1">
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="proicons:person-2" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Name</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.VendorStaff?.User?.fullName ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>

                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="bi:gender-male" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Gender</p>
                                        <h6 className="mb-0 fs-14 label-weight">
                                            <Badge color="light-primary">
                                                {data?.VendorStaff?.User?.gender ? getGenderLabel(data?.VendorStaff?.User?.gender) : '-'}
                                            </Badge>
                                        </h6>
                                    </div>
                                </div>
                            </Col>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="mdi:email-outline" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Email</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.VendorStaff?.User?.email ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-1">
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="solar:phone-outline" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Mobile</p>
                                        <h6 className="mb-0 fs-14 label-weight">
                                            {data?.VendorStaff?.User?.mobile ? parsePhoneNumber(data?.VendorStaff?.User?.mobile) : '-'}
                                        </h6>
                                    </div>
                                </div>
                            </Col>

                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="fa-brands:whatsapp" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Whatsapp No</p>
                                        <h6 className="mb-0 fs-14 label-weight">
                                            {data?.VendorStaff?.User?.whatsAppNumber
                                                ? parsePhoneNumber(data?.VendorStaff?.User?.whatsAppNumber)
                                                : '-'}
                                        </h6>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-1">
                            <div className="divider divider-start" style={{ marginTop: '10px' }}>
                                <div
                                    style={{ color: 'black', fontSize: '14px', fontWeight: 'bold', color: '#757575' }}
                                    className="divider-text"
                                >
                                    Business Information
                                </div>
                            </div>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="ion:business-outline" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">{data?.Business?.name ?? '-'}</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.Business?.name ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="tabler:businessplan" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Business Entity</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.Business?.BusinessType?.name ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="fluent-mdl2:date-time" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Since</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.Business?.registrationDate ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-1">
                            {/* <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="hugeicons:delivery-delay-02" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">GST</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.Business?.name ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col> */}
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="entypo:address" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">Address</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.address ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="mdi:map-marker-radius" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">State</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.State?.name ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                            <Col lg="4" md="4" sm="6" xs="12">
                                <div className="d-flex">
                                    <div className="d-flex flex-shrink-0 align-self-center me-1">
                                        <div className="avatar bg-light-primary text-primary p-50">
                                            <Icon icon="material-symbols:location-city-rounded" width={20} height={20} />
                                        </div>
                                    </div>
                                    <div className="flex-grow-1 overflow-hidden">
                                        <p className="mb-0">City</p>
                                        <h6 className="mb-0 fs-14 label-weight">{data?.City?.name ?? '-'}</h6>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </CardBody>
                </Card>
            ) : (
                <AboutShimmer />
            )}
            <ProfileModal open={modal} handleModal={handleModal} />
        </Fragment>
    );
};

export default ProfileAbout;
