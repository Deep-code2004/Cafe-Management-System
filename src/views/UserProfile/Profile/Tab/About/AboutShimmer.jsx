import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap';

const AboutShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="border-bottom mb-1 d-block pb-50 pt-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center">
                        <CardTitle>
                            <Skeleton height={20} width={150} />
                            <Skeleton height={15} width={400} className="mb-0" />
                        </CardTitle>
                    </div>
                </CardHeader>
                <CardBody>
                    <div className="divider divider-start mt-0">
                        <div
                            style={{
                                color: '#757575'
                            }}
                            className="divider-text"
                        >
                            <Skeleton width={200} height={14} />
                        </div>
                    </div>

                    <Row style={{ rowGap: '7px' }}>
                        <Col lg="4" md="4" sm="6" xs="12" className="sm-xs">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>

                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>

                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>

                        <div className="divider divider-start mt-50 mb-50">
                            <div
                                style={{
                                    color: '#757575'
                                }}
                                className="divider-text"
                            >
                                <Skeleton width={200} height={14} />
                            </div>
                        </div>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>

                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>

                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                        <Col lg="4" md="4" sm="6" xs="12">
                            <div className="d-flex align-items-start about-col-gap">
                                <div>
                                    <Skeleton circle height={30} width={30} />
                                </div>
                                <div className="d-flex full-width flex-column gap-0">
                                    <Skeleton height={20} />
                                    <Skeleton height={17} />
                                </div>
                            </div>
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </SkeletonTheme>
    );
};

export default AboutShimmer;
