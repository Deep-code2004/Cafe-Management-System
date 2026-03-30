// ** Redux Imports
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// auth config import
import authConfig from '@src/auth/config.js';

// Axios Imports
import axios from '@src/service/axios';

// secure ls
import { secureGet, secureSet } from '@src/service/secureLs';

// toast
import { toast } from 'react-toastify';

const initialUser = () => {
    // const item = window.localStorage.getItem(authConfig.storageUserDataKeyName);
    const item = secureGet(authConfig.storageUserDataKeyName);

    //** Parse stored json or if none return initialValue
    return item;
};

const getAccessToken = () => {
    const item = window.localStorage.getItem(authConfig.storageTokenKeyName);
    //** Parse stored json or if none return initialValue
    // return item ? JSON.parse(item) : {};
    return {};
};

export const verifyToken = createAsyncThunk('authentication/verifyToken', async () => {
    try {
        const res = await axios.get('/verify-token', {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        return res.data;
    } catch (err) {
        // toast.error('Session Expired!');
        return false;
    }
});

export const handleSessionLogout = createAsyncThunk('authentication/handleSessionLogout', async () => {
    try {
        const res = await axios.get('/user-logout', {
            headers: {
                'content-type': 'application/json'
            }
        });
    } catch (err) {
        return Promise.reject(err);
    }
});

export const permissonbyRoleId = createAsyncThunk('authentication/getPermissionByRole', async (roleId, { dispatch }) => {
    try {
        const response = await axios.get('/role/getRolePermission/' + roleId, {
            headers: {
                'content-type': 'application/json'
            }
        });

        // Extract permissionIds from the new response format (array of objects with permissionId)
        const permissions = response.data.data?.data?.map((p) => p.permissionId) || [];
        dispatch(setPermissons(permissions));
    } catch (error) {
        toast.error(error.response?.data?.message || 'Error in get user permission');
    }
});

export const authSlice = createSlice({
    name: 'authentication',
    initialState: {
        userData: initialUser(),
        accessToken: getAccessToken(),
        optForRecycle: false
    },
    reducers: {
        changeUserData: (state, action) => {
            state[authConfig.storageUserDataKeyName] = action.payload;
            // localStorage.setItem(authConfig.storageUserDataKeyName, JSON.stringify(action.payload.userData));
            secureSet(authConfig.storageUserDataKeyName, action.payload);
        },
        changeOriginToken: (state, action) => {
            const originalAccessToken = window.localStorage.getItem(authConfig.storageTokenKeyName);
            state[authConfig.storageMockAdminKeyName] = originalAccessToken;
            localStorage.setItem(authConfig.storageMockAdminKeyName, originalAccessToken);
        },
        changeOriginReplaceToken: (state, action) => {
            const originalAccessToken = window.localStorage.getItem(authConfig.storageMockAdminKeyName);
            state[authConfig.storageTokenKeyName] = originalAccessToken;
            localStorage.setItem(authConfig.storageTokenKeyName, originalAccessToken);
            localStorage.removeItem(authConfig.storageMockAdminKeyName);
        },
        changeAccessToken: (state, action) => {
            state[authConfig.storageTokenKeyName] = action.payload.accessToken;
            localStorage.setItem(authConfig.storageTokenKeyName, JSON.stringify(action.payload.accessToken));
        },
        handleLogin: (state, action) => {
            console.log(action.payload);

            state[authConfig.storageUserDataKeyName] = action.payload;
            // localStorage.setItem(authConfig.storageUserDataKeyName, JSON.stringify(action.payload.userData));
            secureSet(authConfig.storageUserDataKeyName, action.payload);

            state[authConfig.storageTokenKeyName] = action.payload.accessToken;
            console.log('Payload :', action.payload);
            localStorage.setItem(authConfig.storageTokenKeyName, JSON.stringify(action.payload.accessToken));
        },
        handleLogout: (state) => {
            state.userData = {};
            state[authConfig.storageTokenKeyName] = null;
            state[authConfig.storageUserDataKeyName] = null;
            // localStorage.removeItem('vendorId');

            // ** Remove user, accessToken from localStorage
            localStorage.removeItem(authConfig.storageProjectSettingKeyName);
            localStorage.removeItem(authConfig.storageUserDataKeyName);
            localStorage.removeItem(authConfig.storageTokenKeyName);
            localStorage.removeItem(authConfig.storagePermissionKeyName);
        },
        setPermissons: (state, action) => {
            console.log(action.payload);

            state.userData.permissionsId = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder.addCase(verifyToken.fulfilled, (state, action) => {
            if (action.payload) {
                state[authConfig.storageUserDataKeyName] = action.payload;
                // localStorage.setItem(authConfig.storageUserDataKeyName, JSON.stringify(action.payload.userData));
                secureSet(authConfig.storageUserDataKeyName, action.payload);
                // secureSet(authConfig.storagePermissionKeyNameForLaundryRoom, action?.payload?.permissions);
                state.optForRecycle = action.payload?.vendorData?.optForRecycle ?? false;
            }
        });
    }
});

export const { handleLogin, handleLogout, changeAccessToken, changeUserData, changeOriginToken, changeOriginReplaceToken, setPermissons } =
    authSlice.actions;

export default authSlice.reducer;
