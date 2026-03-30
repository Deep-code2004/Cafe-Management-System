import { SkeletonTheme } from 'react-loading-skeleton';
import Skeleton from 'react-loading-skeleton';
import { Card, CardHeader, CardBody, Row, Col, CardImg } from 'reactstrap';
import 'react-loading-skeleton/dist/skeleton.css';
import Masonry from 'react-masonry-css';

const breakpointColumnsObj = {
    default: 5,
    1500: 4,
    1300: 3,
    1199: 4,
    992: 3,
    768: 2,
    576: 1
};

const GalleryShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <div className="d-flex justify-content-start align-items-center w-100">
                        <Skeleton height={20} width={20} className="me-1" />
                        <Skeleton height={20} width={100} />
                    </div>
                </CardHeader>

                <CardBody>
                    <Row className="border-bottom mb-1">
                        <Col>
                            <Skeleton height={13} width={300} className="ms-25 mb-1" />
                        </Col>
                    </Row>

                    <Masonry
                        className="my-masonry-grid custom-gap gallery-masonry-grid"
                        breakpointCols={breakpointColumnsObj}
                        columnClassName="my-masonry-grid_column"
                    >
                        {Array.from({ length: 8 }).map((_, index) => (
                            <Card key={index} className="border position-relative  gallery-image-card">
                                <div>
                                    <Skeleton height={200} />
                                </div>
                            </Card>
                        ))}
                    </Masonry>
                </CardBody>
            </Card>
        </SkeletonTheme>
    );
};

export default GalleryShimmer;
