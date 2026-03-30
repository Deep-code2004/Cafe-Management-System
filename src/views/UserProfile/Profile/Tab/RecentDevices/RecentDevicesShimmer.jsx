import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap';

const rows = [1, 2, 3, 4, 5];

const RecentDevicesShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="border-bottom p-0 pt-1 ps-2 pb-1">
                    <CardTitle tag="h4">
                        <Skeleton height={18} className="RD-shimmer-1" />
                        <Skeleton style={{ marginTop: '7px' }} height={18} className="RD-shimmer-2" />
                    </CardTitle>
                </CardHeader>
                <CardBody>
                    <Row style={{ margin: '0px' }} className="session-border mt-2">
                        {rows.map((item, index) => (
                            <Col className="d-flex align-items-center justify-content-between p-0 pe-1" sm="12" lg="12" xl="12">
                                <div
                                    style={{ padding: item?.os?.includes('iOS') ? '15px 0 15px 10px' : '10px 0 10px 10px' }}
                                    className="d-flex align-items-center gap-2"
                                >
                                    <Skeleton className="RD-shimmer-3" />
                                    <div className="d-flex flex-column gap-0 ">
                                        <span style={{ marginBottom: '2px' }}>
                                            <Skeleton className="RD-shimmer-4" />
                                        </span>
                                        <span style={{ marginBottom: '2px' }}>
                                            <Skeleton className="RD-shimmer-5" />
                                        </span>
                                        <span>
                                            <Skeleton className="RD-shimmer-6" />
                                        </span>
                                    </div>
                                </div>

                                <Skeleton className="RD-shimmer-7" />
                            </Col>
                        ))}
                    </Row>
                </CardBody>
            </Card>
        </SkeletonTheme>
    );
};

export default RecentDevicesShimmer;
