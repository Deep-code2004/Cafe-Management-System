import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Card, CardBody, Row, Col, CardImg } from 'reactstrap';

const OwnerBranchCardShimmer = ({ count = 8 }) => {
    return (
        <>
            <Row>
                <Col md="12" sm="12" className="mb-1">
                    <Skeleton height={35} width={'100%'} />
                </Col>
            </Row>

            {Array.from({ length: count }).map((_, index) => (
                <SkeletonTheme key={index} baseColor="#F5F5F5" highlightColor="#e0e0e0">
                    <Col md="3" sm="12">
                        <Card className="mb-1 dashboard-card dashboard-card-border position-relative custom-card">
                            <div className="card-img-top">
                                <Skeleton height={150} width={'100%'} />
                            </div>
                            <CardBody>
                                <div className="d-flex justify-content-between align-items-center">
                                    <Skeleton height={25} width={250} />
                                </div>
                                <Skeleton height={65} width={'100%'} />
                                <Skeleton height={35} width={'100%'} />
                            </CardBody>
                        </Card>
                    </Col>
                </SkeletonTheme>
            ))}
        </>
    );
};

export default OwnerBranchCardShimmer;
