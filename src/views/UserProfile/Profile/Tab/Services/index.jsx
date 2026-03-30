// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from 'reactstrap';
import AboutShimmer from '../About/AboutShimmer';
import { Fragment, useState, useEffect } from 'react';
import { Edit } from 'react-feather';
import { useSkin } from '@hooks/useSkin';
import { getServiceOptions } from '../../store';
import ServiceShimmer from './ServiceShimmer';

const Services = ({ active }) => {
    const servicesOption = useSelector((state) => state.profile.service);
    const dispatch = useDispatch();

    const { skin } = useSkin();
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getAllServiceOptions = async () => {
        setLoading(true);
        await dispatch(getServiceOptions())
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
        if (active === 'service' && !isDataLoaded) {
            getAllServiceOptions();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);
    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex justify-content-start align-items-center w-100">
                            <Icon
                                icon="material-symbols:local-laundry-service-outline"
                                width={20}
                                height={20}
                                className="me-0 text-primary"
                            />
                            <span className="header-label dark-mode" style={{ fontSize: '16px' }}>
                                Service(s)
                            </span>
                        </div>
                    </CardHeader>

                    <CardBody>
                        <Row className="border-bottom">
                            <p
                                className="ms-25"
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
                            {servicesOption?.map((item) => {
                                return (
                                    <Col sm="12" md="12" lg="12" xl="6" xxl="3" className="pe-0 mb-0 ">
                                        <Card className="shadow-sm position-relative custom-card">
                                            <CardBody
                                                className="text-center py-1 "
                                                style={{
                                                    borderRadius: '5px',
                                                    boxShadow:
                                                        'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                                }}
                                            >
                                                <div
                                                    className="border rounded-circle"
                                                    style={{
                                                        width: '65px',
                                                        height: '65px',
                                                        borderRadius: '50%',
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        alignItems: 'center',
                                                        overflow: 'hidden',
                                                        margin: '0 auto',
                                                        padding: '7px'
                                                    }}
                                                >
                                                    <img
                                                        src={item?.image?.location}
                                                        style={{
                                                            maxWidth: '100%',
                                                            borderRadius: '50%',
                                                            maxHeight: '100%',
                                                            objectFit: 'contain'
                                                        }}
                                                        alt={item?.label}
                                                    />
                                                </div>

                                                <div className="mt-50 fw-bold" style={{ color: '#000' }}>
                                                    <b>{item?.label}</b>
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
                <ServiceShimmer />
            )}
        </Fragment>
    );
};

export default Services;
