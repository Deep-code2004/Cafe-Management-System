import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
import queryString from 'query-string';

export const getPermission = createAsyncThunk('permissionSlice/getPermission', async () => {
    try {
        let response = await axios.get('/role/get-all-permissions?limit=1000', {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Map data to ensure it works properly with DataGrid
        const mappedPermissions = response.data.data.data.map((permission) => ({
            ...permission,
            id: permission.permissionId,
            name: permission.permissionName
        }));

        return Promise.resolve(mappedPermissions);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const createPermission = createAsyncThunk('permissionSlice/createPermission', async (data, { dispatch }) => {
    try {
        let response = await axios.post('/role/create-permission', data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Permission added successfully.');
        dispatch(getPermission());

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const getPermissionById = createAsyncThunk('permissionSlice/getPermissionById', async (id) => {
    try {
        let response = await axios.get('/role/get-permission-by-id/' + id, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        return Promise.resolve(response.data.data);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const updatePermission = createAsyncThunk('permissionSlice/updatePermission', async (data, { dispatch }) => {
    try {
        let response = await axios.put('/role/update-permission/' + data.id, data?.data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Permission updated succesfully.');
        dispatch(editPermission(data));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const deletePermission = createAsyncThunk('permissionSlice/deletePermission', async (deleteId, { dispatch }) => {
    try {
        let response = await axios.delete('/role/delete-permission/' + deleteId, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Permission deleted successfully.');
        dispatch(removePermission(deleteId));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const permissionSlice = createSlice({
    name: 'permissionSlice',
    initialState: {
        data: [],
        selectedPermission: {}
    },
    reducers: {
        handleSelectedPermission: (state, action) => {
            state.selectedPermission = action.payload;
        },
        removePermission: (state, action) => {
            state.data = state.data.filter((dt) => dt.id !== action.payload);
        },
        editPermission: (state, action) => {
            state.data = state.data.map((dt) => {
                if (dt.id !== action.payload.id) {
                    return dt;
                }
                return { ...dt, ...action.payload.data };
            });
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getPermission.fulfilled, (state, action) => {
            state.data = action?.payload;
            return;
        });
        builder.addCase(getPermissionById.fulfilled, (state, action) => {
            state.selectedPermission = action.payload;
            return;
        });
    }
});

export const { handleSelectedPermission, removePermission, editPermission } = permissionSlice.actions;

export default permissionSlice.reducer;
