import React, { Fragment, useEffect, useState } from 'react';
import { Card, CardBody } from 'reactstrap';
import classnames from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
// import { getActivity } from '../../store/index';
import moment from 'moment';
import ActivityShimmer from './ActivityShimmer';
import { getActivity } from '../../store';

const Activity = ({ activeTab }) => {
    const dispatch = useDispatch();
    const [data, setData] = useState([]);
    const [isShimmer, setIsShimmer] = useState(false);

    const getAllActivity = async () => {
        setIsShimmer(true);
        await dispatch(getActivity())
            .unwrap()
            .then((res) => {
                setIsShimmer(false);
                setData(res);
            })
            .catch((err) => {
                setIsShimmer(false);
                console.log('err', err);
            });
    };

    useEffect(() => {
        if (activeTab === 'activity') {
            getAllActivity();
        }
    }, [activeTab]);

    return (
        <Fragment>
            {!isShimmer ? (
                <Card>
                    <CardBody>
                        <ul className="timeline">
                            {data.map((item, i) => {
                                const ItemTag = item.tag ? item.tag : 'li';

                                return (
                                    <ItemTag key={i} className={classnames('timeline-item')}>
                                        <span
                                            className={classnames('timeline-point', {
                                                [`timeline-point-${item.color}`]: item.color,
                                                'timeline-point-indicator': !item.icon
                                            })}
                                        >
                                            {item.icon ? item.icon : null}
                                        </span>
                                        <div className="timeline-event">
                                            <p
                                                className={classnames('mb-0', {
                                                    'mb-0': i === data.length - 1 && !item.customContent
                                                })}
                                            >
                                                {item?.AuditLogDetails?.model && item.operation
                                                    ? item?.AuditLogDetails?.model + ' Was ' + item.operation + 'D'
                                                    : '-'}
                                            </p>
                                            <p className={classnames('mb-0')}>
                                                <b>{moment(item.createdAt).format('Do MMMM YYYY, h:mm a')}</b>
                                            </p>
                                        </div>
                                    </ItemTag>
                                );
                            })}
                        </ul>
                    </CardBody>
                </Card>
            ) : (
                <ActivityShimmer />
            )}
        </Fragment>
    );
};

export default Activity;
