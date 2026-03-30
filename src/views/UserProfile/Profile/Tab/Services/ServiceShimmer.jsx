import { Card, CardBody, CardHeader, Col, Row } from 'reactstrap';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ServiceShimmer = () => {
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
                            <Col md="3" sm="12" className="pe-0 mb-0" key={index}>
                                <Card className="shadow-sm position-relative custom-card">
                                    <CardBody
                                        className="text-center py-1"
                                        style={{
                                            borderRadius: '5px',
                                            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                        }}
                                    >
                                        <div
                                            className="border rounded-circle mx-auto mb-1"
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                overflow: 'hidden',
                                                padding: '7px'
                                            }}
                                        >
                                            <Skeleton circle height={50} width={50} />
                                        </div>
                                        <Skeleton height={14} width={70} className="mx-auto" />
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

export default ServiceShimmer;
