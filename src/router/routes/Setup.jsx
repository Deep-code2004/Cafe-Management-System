import { lazy } from 'react';

const User = lazy(() => import('../../views/Setup/User'));
const UserForm = lazy(() => import('../../views/Setup/User/components/Form'));
const Role = lazy(() => import('../../views/Setup/Role'));
const Permission = lazy(() => import('../../views/Setup/Permission'));
const Right = lazy(() => import('../../views/Setup/Role/Rights'));
import { permissions } from '@src/utility/permisson';

const SetupRoutes = [
    {
        path: '/setup/user',
        element: <User />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        },
        dbId: permissions.USER_READ
    },
    {
        path: '/setup/user/add',
        element: <UserForm />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        },
        dbId: permissions.USER_CREATE
    },
    {
        path: '/setup/user/edit/:id',
        element: <UserForm />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        },
        dbId: permissions.USER_UPDATE
    },
    {
        path: '/setup/role',
        element: <Role />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
        // dbId:permissions.Role
    },
    {
        path: '/setup/role/edit/:id',
        element: <Role />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    },
    {
        path: '/setup/permission',
        element: <Permission />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    },
    {
        path: '/setup/role/rights/:id',
        element: <Right />,
        meta: {
            publicRoute: false,
            restrictedRoute: true
        }
    }
];

export default SetupRoutes;
