import { Fragment } from 'react';
import Helmet from 'react-helmet';
import PermissionTable from './components/PermissionTable';

const ReactHookForm = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Permissions</title>
            </Helmet>
            <PermissionTable />
        </Fragment>
    );
};

export default ReactHookForm;
