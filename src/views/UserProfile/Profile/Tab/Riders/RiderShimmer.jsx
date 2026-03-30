import { Card, CardBody, CardHeader, Col, Row } from 'reactstrap';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const RiderShimmer = () => {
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
                        {Array.from({ length: 8 }).map((_, index) => (
                            <Col lg="3" md="6" sm="12" className="mb-1" key={index}>
                                <Card className="shadow-sm border-0 h-100">
                                    <div
                                        style={{
                                            backgroundColor: '#e0e0e0',
                                            height: '5px',
                                            borderTopLeftRadius: '6px',
                                            borderTopRightRadius: '6px'
                                        }}
                                    ></div>

                                    <CardBody
                                        className="pt-0"
                                        style={{
                                            borderRadius: '5px',
                                            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                        }}
                                    >
                                        <div className="d-flex flex-wrap align-items-center mt-n1">
                                            <div className="me-2 mb-2 mt-1" style={{ flexShrink: 0 }}>
                                                <Skeleton circle height={70} width={70} />
                                            </div>

                                            <div className="flex-grow-1 mt-1">
                                                <Skeleton height={18} width={`80%`} className="mb-1" />
                                                <Skeleton height={14} width={`70%`} className="mb-50" />
                                                <Skeleton height={14} width={`60%`} />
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

export default RiderShimmer;
