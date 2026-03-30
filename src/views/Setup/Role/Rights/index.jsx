import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getRights, setRole } from './store';
import { useParams } from 'react-router-dom';
import { Fragment } from 'react';
import Helmet from 'react-helmet';
import Table from './components/Table';
const index = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setRole({ id }));
        dispatch(getRights(id));
    });
    return (
        <Fragment>
            <Helmet>
                <title>Role & Rights</title>
            </Helmet>
            <Table />
        </Fragment>
    );
};

export default index;
