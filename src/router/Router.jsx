// ** Router imports
import { lazy, useEffect } from 'react';

// ** Router imports
import { useRoutes, Navigate, useNavigate, useLocation } from 'react-router-dom';

// ** Layouts
import BlankLayout from '@layouts/BlankLayout';

// ** Hooks Imports
import { useLayout } from '@hooks/useLayout';

// ** Utils
import { isUserLoggedIn } from '../utility/Utils';

// ** GetRoutes
import { getRoutes } from './routes';
import SelectRole from '@src/views/Authentication/SelectRole';

// ** Components
const Error = lazy(() => import('../views/Misc/Error'));
const Login = lazy(() => import('../views/Authentication/Login'));

const NotAuthorized = lazy(() => import('../views/Misc/NotAuthorized'));
const ForgetPassword = lazy(() => import('../views/Authentication/ForgotPassword'));
const ResetPassword = lazy(() => import('../views/Authentication/ResetPassword'));
const SessionExpired = lazy(() => import('../views/Authentication/SessionExpired'));
const InternalServerError = lazy(() => import('../views/Authentication/InternalServerError'));
const UserAlreadyVerify = lazy(() => import('../views/Authentication/UserAlreadyVerify'));
const UserNotFound = lazy(() => import('../views/Authentication/UserNotFound'));
const VerifyEmailCover = lazy(() => import('../views/Authentication/VerifyEmailCover'));
const VerifySuccessPage = lazy(() => import('../views/Authentication/VerifySuccessPage'));
const FirstTimeLoginAfterPasswordChange = lazy(() => import('../views/Authentication/FirstTimeLoginAfterPasswordChange'));
const LoginWithGoogle = lazy(() => import('../views/Authentication/LoginWithGoogle'));

const Router = () => {
    // ** Hooks
    const { layout } = useLayout();
    const location = useLocation();
    // console.log(layout)

    const allRoutes = getRoutes(layout);
    const getHomeRoute = () => {
        const user = isUserLoggedIn();

        if (user) {
            return '/dashboard';
        } else {
            return `/login?query=${encodeURIComponent(location.pathname + location.search)}`;
        }
    };

    const routes = useRoutes([
        {
            path: '/',
            index: true,
            element: <Navigate replace to={getHomeRoute()} />
        },
        // {
        //     path: '/dashboard',
        //     // index: true,
        //     element: <Navigate replace to={getHomeRoute()} />
        // },
        {
            path: '/login',
            element: <BlankLayout />,
            children: [
                {
                    path: '/login',
                    element: <Login />,
                    meta: {
                        layout: 'blank',
                        publicRoute: true,
                        restricted: true
                    }
                }
            ]
        },
        {
            path: '/login-with-google/:id',
            element: <LoginWithGoogle />
        },
        // {
        //     path: '/email-verify/:id',
        //     // exact: true,
        //     element: <VerifyEmailCover />,
        //     layout: 'BlankLayout',
        //     meta: {
        //         publicRoute: true,
        //     },
        // },
        {
            path: '/email-verify',
            // exact: true,
            element: <VerifyEmailCover />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: false
            }
        },
        {
            path: '/change-password',
            element: <FirstTimeLoginAfterPasswordChange />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: false
            }
        },
        {
            path: '/verification-success',
            exact: true,
            element: <VerifySuccessPage />,
            layout: 'blank',
            meta: {
                publicRoute: true
            }
        },
        {
            path: '/forget-password',
            element: <ForgetPassword />,
            layout: 'blank'
        },
        // {
        //     path: '/reset-password/:id',
        //     element: <ResetPassword />,
        //     layout: 'BlankLayout',
        //     meta: {
        //         publicRoute: true,
        //     },
        // },
        {
            path: '/reset-password',
            element: <ResetPassword />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: true
            }
        },

        {
            path: '/session-expired',
            exact: true,
            element: <SessionExpired />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: true
            }
        },
        {
            path: '/internal-server-error',
            exact: true,
            element: <InternalServerError />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: true
            }
        },
        {
            path: '/user-already-verified',
            exact: true,
            element: <UserAlreadyVerify />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: true
            }
        },
        {
            path: '/user-not-found',
            exact: true,
            element: <UserNotFound />,
            layout: 'BlankLayout',
            meta: {
                publicRoute: true
            }
        },

        {
            path: '/auth/not-auth',
            element: <BlankLayout />,
            children: [{ path: '/auth/not-auth', element: <NotAuthorized /> }]
        },
        {
            path: '/select-role',
            element: <SelectRole />,
            meta: {
                publicRoute: false
            }
        },
        {
            path: '*',
            element: <BlankLayout />,
            children: [{ path: '*', element: <Error /> }]
        },
        ...allRoutes
    ]);
    return routes;
};

export default Router;
