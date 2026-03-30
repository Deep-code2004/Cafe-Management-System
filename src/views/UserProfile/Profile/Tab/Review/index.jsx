// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, CardImg } from 'reactstrap';
import { Fragment, useState, useEffect } from 'react';
import { Edit, Eye } from 'react-feather';
import { useSkin } from '@hooks/useSkin';

// import { getDashboardCustomerReview } from '@src/views/Dashboard/store';
import Rating from 'react-rating';
import moment from 'moment';
import { handleImageError, truncateTitle } from '@src/utility/Utils';
import ReviewShimmer from './ReviewShimmer';
import DefaultAvatar from '../../../../../assets/images/avatars/default.jpg';
import customerReview from '../../../../../assets/images/customerReview.png';

const Review = ({ active }) => {
    const customerReviewData = useSelector((state) => state?.dashboard?.customerReview);

    const { skin } = useSkin();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getAllReview = async () => {
        setLoading(true);
        // await dispatch(getDashboardCustomerReview())
        //     .unwrap()
        //     .then(() => {
        //         setLoading(false);
        //     })
        //     .catch((err) => {
        //         setLoading(false);
        //         console.error('err: ', err);
        //     });
    };

    useEffect(() => {
        if (active === 'review' && !isDataLoaded) {
            getAllReview();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);

    return (
        <Fragment>
            {loading ? (
                <ReviewShimmer />
            ) : customerReviewData?.length > 0 ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center w-100">
                            <Icon icon="carbon:review" width={20} height={20} className="me-25 text-primary" />

                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                Review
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
                                View the Review associated with your profile.
                            </p>
                        </Row>

                        <Row className="mt-1 match-height">
                            {customerReviewData?.map((item, index) => (
                                <Col xs="12" sm="12" md="12" lg="12" xl="6" xxl="4" key={index} className="mb-0">
                                    <Card className="shadow-sm custom-card ">
                                        <CardBody
                                            className="p-0"
                                            style={{
                                                borderRadius: '5px',
                                                boxShadow: 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                            }}
                                        >
                                            <div style={{ minHeight: '113px' }} className="d-flex gap-1 h-40">
                                                <div
                                                    style={{
                                                        width: '130px',
                                                        height: '113px',
                                                        overflow: 'hidden',
                                                        flexShrink: 0,
                                                        borderTopLeftRadius: '4px',
                                                        borderBottomLeftRadius: '4px'
                                                    }}
                                                >
                                                    <img
                                                        src={
                                                            item?.Customer?.User?.profileImage?.location
                                                                ? item?.Customer?.User?.profileImage?.location
                                                                : DefaultAvatar
                                                        }
                                                        alt={item?.Customer?.User?.profileImage?.location}
                                                        style={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover'
                                                        }}
                                                    />
                                                </div>

                                                <div className="flex-grow-1 p-0  d-flex flex-column justify-content-center ">
                                                    <div className="d-flex justify-content-between align-items-center mb-0 me-1">
                                                        <h4 className="mb-0 mt-50 fw-bold text-dark">{item?.Customer?.User?.fullName}</h4>
                                                        <small className="text-muted">
                                                            {moment().isSame(item?.createdAt, 'day')
                                                                ? moment(item?.createdAt).fromNow()
                                                                : moment(item?.createdAt).format('MMMM D, YYYY')}
                                                        </small>
                                                    </div>

                                                    <div className="d-flex align-items-center mt-25 mb-50">
                                                        <Rating
                                                            stop={5}
                                                            emptySymbol={
                                                                <Icon icon="mdi-star-outline" className="text-muted fa-1x" height={18} />
                                                            }
                                                            fullSymbol={<Icon icon="mdi:star" className="text-warning" height={18} />}
                                                            initialRating={Number(item?.rating)}
                                                            readonly
                                                        />
                                                        &nbsp;
                                                        <div className="text-dark">{item.rating}</div>
                                                    </div>

                                                    <div
                                                        className="text-secondary me-1 "
                                                        style={{
                                                            fontSize: '13px',
                                                            display: '-webkit-box',
                                                            WebkitLineClamp: 3,
                                                            WebkitBoxOrient: 'vertical',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                            wordBreak: 'break-word',
                                                            lineHeight: '1.3em',
                                                            maxHeight: '3.9em'
                                                        }}
                                                    >
                                                        {item?.comment}
                                                    </div>
                                                </div>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </CardBody>
                </Card>
            ) : (
                <Card>
                    <CardBody>
                        <div className="text-center">
                            <div className="d-flex justify-content-center align-items-center mb-0">
                                <img
                                    className="no-data-image"
                                    src={customerReview}
                                    alt="completedOrderNoDataFound"
                                    onError={handleImageError}
                                />
                            </div>
                            <div className="d-flex justify-content-center align-items-center">
                                <h4 className="mb-0">No Customer Review Recorded yet !!</h4>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            )}
        </Fragment>
    );
};

export default Review;
