import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Card, CardBody, CardHeader, Col, Row } from 'reactstrap';

const ReviewShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex justify-content-start align-items-center w-100">
                        <Skeleton height={20} width={20} className="me-0" />
                        <Skeleton height={20} width={100} className="ms-1" />
                    </div>
                </CardHeader>

                <CardBody>
                    <Row className="border-bottom mb-1">
                        <Col>
                            <Skeleton height={13} width={300} className="ms-25 mb-1" />
                        </Col>
                    </Row>

                    <Row className="mt-1 match-height">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <Col xs="12" sm="12" md="12" lg="12" xl="6" xxl="4" key={index} className="mb-0">
                                <Card className="shadow-sm custom-card">
                                    <CardBody
                                        className="p-0 "
                                        style={{
                                            borderRadius: '5px',
                                            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                        }}
                                    >
                                        <div style={{ height: '113px' }} className="d-flex gap-1 h-40">
                                            <div
                                                style={{
                                                    width: '130px',
                                                    height: '113px',
                                                    flexShrink: 0,
                                                    borderTopLeftRadius: '4px',
                                                    borderBottomLeftRadius: '4px',
                                                    overflow: 'hidden'
                                                }}
                                                className="review-image"
                                            >
                                                <Skeleton height={'100%'} width={'100%'} />
                                            </div>

                                            <div className="flex-grow-1 p-0 d-flex flex-column justify-content-center">
                                                <div className="d-flex justify-content-between align-items-center mb-0 me-1">
                                                    <Skeleton height={12} width={80} />
                                                    <Skeleton height={12} width={80} />
                                                </div>

                                                <div className="d-flex align-items-center mt-25 mb-50">
                                                    {Array.from({ length: 5 }).map((_, idx) => (
                                                        <div className="skeleton-star" key={idx} />
                                                    ))}
                                                    <Skeleton width={24} height={12} className="ms-1" />
                                                </div>

                                                <div>
                                                    <Skeleton height={12} width={'80%'} count={2} />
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
        </SkeletonTheme>
    );
};

export default ReviewShimmer;
