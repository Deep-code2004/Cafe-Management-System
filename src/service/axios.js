import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// axios import
import axios from 'axios';

// service object import
import service from './constant';

// auth config import
import authConfig from '@src/auth/config.js';

import { handleLogout } from '@store/authentication';

// import { getPermission } from '@store/permission';
import { useDispatch } from 'react-redux';
import showLoader, { forceHideLoader } from '@components/loader';

// Set base URL on axios
axios.defaults.baseURL = service.API_URL + '/api/v1';

const AxiosInterceptor = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        /* Remove old interceptors (Vite keeps memory) */
        if (axios.__req) axios.interceptors.request.eject(axios.__req);
        if (axios.__res) axios.interceptors.response.eject(axios.__res);

        /* REQUEST */
        axios.__req = axios.interceptors.request.use((config) => {
            const token = localStorage.getItem(authConfig.storageTokenKeyName);

            if (token) {
                config.headers.Authorization = `${JSON.parse(token)}`;
            }

            if (config?.loader === true) showLoader(true);
            return config;
        });

        /* RESPONSE */
        axios.__res = axios.interceptors.response.use(
            (response) => {
                if (response?.config?.loader === true) showLoader(false);
                return response;
            },
            async (error) => {
                //* const { config, response: { status } } = error
                const { response } = error;

                if (error?.code === 'ERR_CANCELED') {
                    return new Promise(() => {});
                }
                //* if (status === 403)
                if (response && response.status === 403) {
                    dispatch(getPermission());
                    navigate('/auth/forbidden');
                    forceHideLoader();
                    return Promise.reject(error);
                }

                //* if (status === 404)
                else if (response && response.status === 404) {
                    forceHideLoader();
                    return Promise.reject(error);
                }

                //* if (status === 401)
                else if (response && response.status === 401) {
                    dispatch(handleLogout());
                    navigate('/login');
                    // return (window.location.href = '/login');
                    forceHideLoader();
                    return Promise.reject(error);
                }

                // error message for blob response
                if (response?.config?.responseType && response?.config?.responseType == 'blob') {
                    const jsonData = await convertBlobToJson(response.data);
                    response.data = jsonData;
                }
                forceHideLoader();
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.request.eject(axios.__req);
            axios.interceptors.response.eject(axios.__res);
        };
    }, []);

    return null;
};

const convertBlobToJson = (data) => {
    return new Promise((resolve, reject) => {
        try {
            var reader = new FileReader();
            reader.onload = function (event) {
                var blobData = event.target.result;
                var errorData = JSON.parse(blobData);
                return resolve(errorData);
            };
            reader.readAsText(data);
        } catch (err) {
            return reject(err);
        }
    });
};

export default axios;

export { AxiosInterceptor };
