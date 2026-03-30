import { SkeletonTheme } from 'react-loading-skeleton';
import Skeleton from 'react-loading-skeleton';
import { Card, CardHeader, CardBody, Row, Col } from 'reactstrap';
import 'react-loading-skeleton/dist/skeleton.css';

const HoursShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex justify-content-start align-items-center w-100">
                        <Skeleton height={20} width={22} className="me-1" />
                        <Skeleton height={20} width={120} />
                    </div>
                </CardHeader>

                <CardBody>
                    <Row className="border-bottom mb-1">
                        <Col>
                            <Skeleton height={13} width={250} className="ms-25 mb-1" />
                        </Col>
                    </Row>

                    <Row className="mt-1">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <Col xxl="3" xl="4" md="4" sm="6" xs="12" key={index}>
                                <Card className="shadow-sm">
                                    <CardBody
                                        className="pt-1"
                                        style={{
                                            borderRadius: '5px',
                                            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px'
                                        }}
                                    >
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-center">
                                                <div
                                                    className=" me-1"
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: 'center',
                                                        alignItems: 'center',
                                                        width: '36px',
                                                        height: '36px',
                                                        borderRadius: '50%'
                                                    }}
                                                >
                                                    <Skeleton circle height={30} width={30} />
                                                </div>
                                                <div>
                                                    <Skeleton height={14} width={80} className="mb-50" />
                                                    <Skeleton height={12} width={100} />
                                                </div>
                                            </div>
                                            <Skeleton height={20} width={60} />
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

export default HoursShimmer;
