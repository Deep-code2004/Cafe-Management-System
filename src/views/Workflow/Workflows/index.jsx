import { Fragment } from 'react';
import Helmet from 'react-helmet';
import AllWorkflow from './components/AllWorkflow'

const ReactHookForm = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Workflows</title>
            </Helmet>
            <AllWorkflow />
        </Fragment>
    );
};

export default ReactHookForm;