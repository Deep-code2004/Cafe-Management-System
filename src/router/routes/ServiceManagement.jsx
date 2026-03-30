import { lazy } from 'react';

const Category = lazy(() => import('../../views/ServiceManagement/Category'));
const Service = lazy(() => import('../../views/ServiceManagement/Service'));
const ServiceDescription = lazy(() => import('../../views/ServiceManagement/ServiceDescription'));

const ServiceManagementRoutes = [
    {
        path: '/setup/service-management/category',
        element: <Category />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    },
    {
        path: '/setup/service-management/service',
        element: <Service />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    },
    {
        path: '/setup/service-management/service-descriptions',
        element: <ServiceDescription />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    }
];

export default ServiceManagementRoutes;
