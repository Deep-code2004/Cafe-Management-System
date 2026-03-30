// ** React Imports
import { Suspense } from 'react';
import { Navigate } from 'react-router-dom';

// ** Utils
import { isUserLoggedIn } from '@utils';

// auth config import
import authConfig from '@src/auth/config.js';

const PublicRoute = ({ children, route }) => {
    if (route) {
        const loggedIn = isUserLoggedIn();
        const user = JSON.parse(localStorage.getItem(authConfig.storageTokenKeyName));

        const restrictedRoute = route.meta && route.meta.restricted;

        // if (!user.userData?.Roles) {
        //     console.log('selecting userjsjncjsdbch');

        //     return <Navigate to="/select-role" />;
        // }
        if (loggedIn && restrictedRoute) {
            return <Navigate to="/dashboard" />;
        }
    }

    return <Suspense fallback={null}>{children}</Suspense>;
};

export default PublicRoute;
