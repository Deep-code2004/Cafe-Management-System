import { Fragment } from 'react';
import Helmet from 'react-helmet';
import RoleTable from './components/RoleTable';

const ReactHookForm = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Role</title>
            </Helmet>
            <RoleTable />
        </Fragment>
    );
};

export default ReactHookForm;
