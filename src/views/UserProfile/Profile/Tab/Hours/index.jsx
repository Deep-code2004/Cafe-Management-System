// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Card, CardBody, CardHeader, Col, Row, Badge } from 'reactstrap';
import AboutShimmer from '../About/AboutShimmer';
import { Fragment, useEffect, useState } from 'react';
import { useSkin } from '@src/utility/hooks/useSkin';
import { getTimeSlot } from '../../store';
import HoursShimmer from './HoursShimmer';

const Hours = ({ active }) => {
    const businessHours = useSelector((state) => state.profile.hours);
    const { skin } = useSkin();
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getAllTimeSlotOptions = async () => {
        setLoading(true);
        await dispatch(getTimeSlot())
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
        if (active === 'hours' && !isDataLoaded) {
            getAllTimeSlotOptions();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);
    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center w-100 ">
                            <Icon icon="fluent-mdl2:date-time-12" width={20} height={20} className="me-25 text-primary" />

                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                Business Hours
                            </span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <Row className="border-bottom mb-1">
                            <p
                                style={{
                                    fontSize: '13px',
                                    color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                    width: '830px',
                                    marginBottom: '7px'
                                }}
                            >
                                Our weekly operation schedule
                            </p>
                        </Row>

                        <Row>
                            {businessHours?.map((slot, index) => {
                                const isClosed = slot.isMaintenance;

                                return (
                                    <Col xxl="3" xl="4" md="4" sm="6" xs="12" key={index}>
                                        <Card className="shadow-sm" style={{ borderLeft: '  3px solid #0e4d90 ' }}>
                                            <CardBody
                                                className="pt-1"
                                                style={{
                                                    borderRadius: '5px',
                                                    boxShadow:
                                                        'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                                }}
                                            >
                                                <div className="d-flex align-items-center mb-0 justify-content-between align-content-center">
                                                    <div className="d-flex align-items-center">
                                                        <div className="d-flex  me-1">
                                                            <div className="avatar bg-light-primary text-primary p-50">
                                                                <span
                                                                    className="fw-bold text-uppercase"
                                                                    style={{ width: '20px', height: '19px' }}
                                                                >
                                                                    {slot.day.charAt(0)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <h5 className="mb-0">{slot.day}</h5>
                                                            {isClosed ? '-' : `${slot.startTime} - ${slot.endTime}`}
                                                        </div>{' '}
                                                    </div>
                                                    <div className="d-flex align-items-center text-muted">
                                                        <Badge
                                                            color={isClosed ? 'light-danger' : 'light-success'}
                                                            className="text-capitalize"
                                                        >
                                                            {isClosed ? 'Closed' : 'Open'}
                                                        </Badge>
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
                <HoursShimmer />
            )}
        </Fragment>
    );
};

export default Hours;
