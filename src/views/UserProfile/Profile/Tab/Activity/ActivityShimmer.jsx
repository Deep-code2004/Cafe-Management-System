import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// ** Reactstrap Imports
import { Card, CardBody } from 'reactstrap';

const ActivityShimmer = () => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            <Card>
                <CardBody>
                    <ul className="timeline">
                        {Array.from({ length: 5 }, (_, index) => {
                            return (
                                <li key={index} className="timeline-item">
                                    <Skeleton className="timeline-point timeline-custom" height={20} width={20} borderRadius="50%" />
                                    <div className="timeline-event">
                                        <Skeleton height={21} />
                                        <Skeleton height={21} />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </CardBody>
            </Card>
        </SkeletonTheme>
    );
};

export default ActivityShimmer;
