import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap';

const ChangeEmailShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="border-bottom">
                    <CardTitle style={{ width: '100%' }} tag="h4">
                        <Skeleton height={21} />
                    </CardTitle>
                </CardHeader>
                <CardBody className="pt-1">
                    <Row className="mb-1 align-items-center">
                        <Col sm="12">
                            <Skeleton className="mb-1" height="22px" />
                            <Col sm="5">
                                <Skeleton height="38px" />
                            </Col>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12}>
                            <Skeleton height="18px" />
                            <ul className="ps-1 ms-25" style={{ fontSize: '13px', marginTop: '8px' }}>
                                <Skeleton height="18px" className="mb-50" />
                                <Skeleton height="18px" className="mb-50" />
                                <Skeleton height="18px" className="mb-50" />
                                <Skeleton height="18px" className="mb-50" />
                            </ul>
                        </Col>

                        <Col className="mt-1 d-flex align-items-center" sm="12">
                            <Skeleton height="38px" className="me-1" width="128px" />
                            <Skeleton height="38px" width="92px" />
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </SkeletonTheme>
    );
};

export default ChangeEmailShimmer;
