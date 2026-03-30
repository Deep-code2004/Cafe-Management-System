import { lazy } from 'react';

const Dashboard = lazy(() => import('../../views/Dashboard'));

const DashboardRoutes = [
    {
        path: '/dashboard',
        element: <Dashboard />,
        meta: {
            publicRoute: false
        }
    }
];

export default DashboardRoutes;
