import { Fragment } from 'react';
import Helmet from 'react-helmet';
import ServiceTable from './components/ServiceTable';

const ServiceView = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Services</title>
            </Helmet>
            <ServiceTable />
        </Fragment>
    );
};

export default ServiceView;
