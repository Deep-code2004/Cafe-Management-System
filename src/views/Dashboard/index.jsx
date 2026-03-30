import { Fragment } from 'react';
import Helmet from 'react-helmet';
import Table from './components/Dashboard';

const Dashboard = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Dashboard - Base</title>
            </Helmet>
            <Table />
        </Fragment>
    );
};

export default Dashboard;
