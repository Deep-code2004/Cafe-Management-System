// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from 'reactstrap';
import AboutShimmer from '../About/AboutShimmer';
import { Fragment, useState, useEffect } from 'react';
import { Edit, Phone } from 'react-feather';
import { useSkin } from '@hooks/useSkin';
import { parsePhoneNumber, truncateTitle } from '@src/utility/Utils';
import { getRiderOptions } from '../../store';
import RiderShimmer from './RiderShimmer';

const Riders = ({ active }) => {
    const riderOptions = useSelector((state) => state.profile.rider);
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const { skin } = useSkin();
    const dispatch = useDispatch();

    const getAllRiderOptions = async () => {
        setLoading(true);
        await dispatch(getRiderOptions())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.error('err: ', err);
            });
    };

    useEffect(() => {
        if (active === 'riders' && !isDataLoaded) {
            getAllRiderOptions();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);

    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center ">
                            <Icon icon="fa6-solid:person-biking" width={20} height={20} className="me-25 text-primary" />

                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                Rider(s)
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

                        <Row className="mt-1 match-height">
                            {riderOptions &&
                                riderOptions?.VendorRiders?.map((item) => {
                                    return (
                                        <Col lg="3" md="6" sm="12" className="mb-1">
                                            <Card className="shadow-sm border-0 h-100">
                                                <div
                                                    style={{
                                                        backgroundColor: '#0E4D90',
                                                        height: '5px',
                                                        borderTopLeftRadius: '6px',
                                                        borderTopRightRadius: '6px'
                                                    }}
                                                ></div>

                                                <CardBody
                                                    className="pt-0"
                                                    style={{
                                                        borderRadius: '5px',
                                                        boxShadow:
                                                            'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                                    }}
                                                >
                                                    <div className="d-flex flex-wrap align-items-center mt-n1">
                                                        <div className="me-2 mb-2 mt-1" style={{ flexShrink: 0 }}>
                                                            {item?.Rider?.User?.profileImage?.location ? (
                                                                <img
                                                                    src={item?.Rider?.User?.profileImage?.location}
                                                                    alt={item?.Rider?.User?.fullName}
                                                                    className="rounded-circle border"
                                                                    style={{ width: '70px', height: '70px', objectFit: 'cover' }}
                                                                />
                                                            ) : (
                                                                <div
                                                                    className="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center border"
                                                                    style={{
                                                                        width: '70px',
                                                                        height: '70px',
                                                                        fontSize: '22px',
                                                                        fontWeight: '600'
                                                                    }}
                                                                >
                                                                    {item?.Rider?.User?.firstName && item?.Rider?.User?.lastName
                                                                        ? item?.Rider?.User?.firstName[0].toUpperCase() +
                                                                          item?.Rider?.User?.lastName[0].toUpperCase()
                                                                        : '?'}
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="flex-grow-1 mt-1">
                                                            <h5
                                                                className="mb-50 text-truncate"
                                                                style={{
                                                                    fontWeight: '600',
                                                                    fontSize: '18px',
                                                                    color: '#000',
                                                                    maxWidth: '100%'
                                                                }}
                                                                title={item?.Rider?.User?.fullName || '-'}
                                                            >
                                                                {item?.Rider?.User?.fullName || '-'}
                                                            </h5>

                                                            <div
                                                                className="d-flex align-items-center mb-25"
                                                                style={{ fontSize: '14px', color: '#0A0A0A', wordBreak: 'break-word' }}
                                                            >
                                                                <Icon
                                                                    icon="eva:pin-outline"
                                                                    style={{ fontSize: '18px' }}
                                                                    className="me-1 flex-shrink-0"
                                                                    color="#0E4D90"
                                                                />
                                                                {item?.Rider?.User?.mobile
                                                                    ? parsePhoneNumber(item?.Rider?.User?.mobile)
                                                                    : '-'}
                                                            </div>

                                                            <div
                                                                className="d-flex align-items-center"
                                                                style={{ fontSize: '14px', color: '#0A0A0A', wordBreak: 'break-word' }}
                                                            >
                                                                <Icon
                                                                    icon="mdi:email-outline"
                                                                    style={{ fontSize: '18px' }}
                                                                    className="me-1 flex-shrink-0"
                                                                    color="#0E4D90"
                                                                />
                                                                {item?.Rider?.User?.email || '-'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </Col>
                                    );
                                })}
                        </Row>
                    </CardBody>
                </Card>
            ) : (
                <RiderShimmer />
            )}
        </Fragment>
    );
};

export default Riders;
