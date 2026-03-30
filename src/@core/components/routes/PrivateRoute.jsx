// ** React Imports
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Suspense } from 'react';
import Cookies from 'js-cookie';

// auth config import
import authConfig from '@src/auth/config.js';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const PrivateRoute = ({ children, route }) => {
    // const navigate = useNavigate();
    // ** Hooks & Vars
    // console.log("token",Cookies.get('accessToken'));
    // const hasRoles=
    const user = JSON.parse(localStorage.getItem(authConfig.storageTokenKeyName));
    const permissionSlice = useSelector((state) => state.auth.userData?.permissionsId);
    const location = useLocation();
    const navigate = useNavigate();
    const { search } = useLocation();
    const urlQuery = new URLSearchParams(search);
    const stateParam = urlQuery.get('query');
    const canView = (id) => {
        if (id) {
            // permissionSlice?.permission?.includes(String(id));
            return permissionSlice?.includes(String(id));
        }
    };

    if (route) {
        let action = null;
        let resource = null;
        let restrictedRoute = false;

        if (route.meta) {
            action = route.meta.action;
            resource = route.meta.resource;
            restrictedRoute = route.meta.restricted;
        }

        if (!user) {
            return (
                <Navigate
                    to={{
                        pathname: '/login',
                        search: `?query=${encodeURIComponent(location.pathname + location.search)}`
                    }}
                    replace
                />
            );
        }
        if (user && restrictedRoute) {
            return <Navigate to="/" />;
        }
        if (user && stateParam) {
            return navigate(stateParam);
        }

        if (route?.dbId) {
            console.log('cannot view');
            if (!canView(route?.dbId)) {
                toast.info();
                return <Navigate to="/dashboard" />;
            }
        }
    }

    return <Suspense fallback={null}>{children}</Suspense>;
};

export default PrivateRoute;
