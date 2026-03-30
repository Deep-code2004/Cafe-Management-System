import React, { Fragment } from 'react';
import Helmet from 'react-helmet';
import ServiceDescriptionsTable from './components/ServiceDescriptionsTable';

const ServiceDescription = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Service Descriptions</title>
            </Helmet>
            <ServiceDescriptionsTable />
        </Fragment>
    );
};

export default ServiceDescription;
