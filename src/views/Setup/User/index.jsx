import { Fragment } from 'react';
import Helmet from 'react-helmet';
import Table from './components/Table';

const ReactHookForm = () => {
    return (
        <Fragment>
            <Helmet>
                <title>User</title>
            </Helmet>
            <Table />
        </Fragment>
    );
};

export default ReactHookForm;
