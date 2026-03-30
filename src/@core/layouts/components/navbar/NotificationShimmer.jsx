import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const DetailsShimmer = ({ length = 5 }) => {
    return (
        <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
            {Array.from({ length }).map((_, index) => (
                <div className="border-top border-bottom" key={index}>
                    <div className="p-1">
                        <Skeleton height={20} width="100%" />
                        <Skeleton height={20} width="100%" />
                    </div>
                </div>
            ))}
        </SkeletonTheme>
    );
};

export default DetailsShimmer;
