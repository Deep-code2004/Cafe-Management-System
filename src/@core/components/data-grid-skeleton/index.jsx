import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';

export const DataGridSkeleton = ({
    GroupPanel = true,
    Export = true,
    SearchPanel = true,
    Paging = true,
    Pager = true,
    rows = 11,
    cols = 11
}) => {
    const customColumnWidths = (index) => {
        if (index === 0) return '20px';
        if (index === 1) return '250px';
        return 'auto';
    };

    const generateRandomShimmerWidth = (index) => {
        if (index === 1) {
            const minWidth = 150;
            const maxWidth = 250;
            const randomWidth = Math.floor(Math.random() * (maxWidth - minWidth + 1)) + minWidth;
            return `${randomWidth}px`;
        }
        return '100%';
    };

    return (
        <>
            <SkeletonTheme baseColor="#F5F5F5" highlightColor="#e0e0e0">
                {/* Top Header Shimmers */}
                <div className="data-grid-header-skeleton">
                    {/* The first Skeleton (300px) on one line */}
                    <div>{GroupPanel && <Skeleton height={30} width={300} style={{ marginLeft: '0' }} />}</div>

                    {/* The second part with two Skeletons on the next line */}
                    <div>
                        {Export && <Skeleton height={30} width={50} />}
                        <div>{SearchPanel && <Skeleton style={{ marginLeft: Export ? '10px' : '' }} height={30} width={130} />}</div>
                    </div>
                </div>

                {/* Data Grid Skeleton */}
                <div style={{ width: '100%', overflowX: 'auto' }}>
                    <PerfectScrollbar>
                        <table
                            style={{
                                borderCollapse: 'collapse',
                                border: '1px solid #e0e0e0',
                                width: '100%',
                                minWidth: '800px'
                            }}
                        >
                            <thead>
                                <tr>
                                    {Array.from({ length: cols }).map((_, index) => (
                                        <th
                                            key={index}
                                            style={{
                                                padding: '20px',
                                                border: '1px solid #e0e0e0',
                                                background: '#fafafa',
                                                whiteSpace: 'nowrap',
                                                width: customColumnWidths(index)
                                            }}
                                        >
                                            {/* Empty table header cells */}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: rows }).map((_, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {Array.from({ length: cols }).map((_, colIndex) => (
                                            <td
                                                key={colIndex}
                                                style={{
                                                    width: customColumnWidths(colIndex),
                                                    padding: '10px',
                                                    border: '1px solid #e0e0e0',
                                                    whiteSpace: 'nowrap'
                                                }}
                                            >
                                                <Skeleton height={22} width={generateRandomShimmerWidth(colIndex)} borderRadius={4} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </PerfectScrollbar>
                </div>

                {/* Bottom Footer Shimmers */}
                <div className="data-grid-footer-skeleton">
                    <div>
                        {Paging && (
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Skeleton height={30} width={40} borderRadius={50} style={{ marginRight: '10px' }} />
                                <Skeleton height={30} width={40} borderRadius={50} style={{ marginRight: '10px' }} />
                                <Skeleton height={30} width={40} borderRadius={50} style={{ marginRight: '10px' }} />
                                <Skeleton height={30} width={40} borderRadius={50} />
                            </div>
                        )}
                    </div>

                    <div>
                        {Pager && (
                            <>
                                <div style={{ paddingBottom: '20px' }} className="data-grid-footer-pager">
                                    <Skeleton height={30} width={250} style={{ marginRight: '10px' }} />
                                    <Skeleton height={30} width={40} borderRadius={50} />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </SkeletonTheme>
        </>
    );
};

export default DataGridSkeleton;
