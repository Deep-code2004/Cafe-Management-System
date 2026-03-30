import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
import queryString from 'query-string';

export const getRights = createAsyncThunk('rightSlice/getRoleRights', async (id, { dispatch }) => {
    try {
        const response = await axios.get('/role/getRolePermission/' + id, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        console.log(response);
        let payload = response.data?.data?.data;
        console.log('permissionSlug', payload);
        // The API might return an object with a message instead of an array if no permissions exist. Handle this safely:
        if (!Array.isArray(payload)) {
            payload = [];
        }
        // The DataGrid requires a keyExpr="id", so we must map permissionId to id for it to render correctly
        const mappedData = payload.map((item) => ({
            ...item,
            id: item.permissionId || item.id
        }));
        return Promise.resolve(mappedData);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const deleteRight = createAsyncThunk('rightSlice/deletRoleRight', async ({ id, roleId }, { dispatch }) => {
    try {
        console.log(id);

        const response = await axios.delete(
            `/role/rolePermission/${id}/${roleId}`,

            {
                headers: {
                    'Content-Type': 'application/json'
                },
                loader: true
            }
        );
        dispatch(removeRight(id));
        // toast.success(response.data.messsage);
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const updateRoleRights = createAsyncThunk('reightSlice/updateRoleRight', async ({ id, permissionId }, { dispatch }) => {
    try {
        const response = await axios.put('/role/updateRolePermission/' + id, permissionId, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        dispatch(getRights(id));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const getRoleRightsOptions = createAsyncThunk('rightSlice/roleRightOptions', async (data, { dispatch }) => {
    try {
        const response = await axios.get('/role/get-permissions/options', {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});
const rightSlice = createSlice({
    name: 'rightSlice',
    initialState: {
        data: [],
        selectedRole: {}
    },

    reducers: {
        handleSelectedRole: (state, action) => {
            state.selectedRole = action.payload;
        },
        removeRight: (state, action) => {
            state.data = state.data.filter((dt) => dt.permissionId != action.payload);
        },
        setRole: (state, action) => {
            state.selectedRole = action.payload;
        },
        clearRights: (state) => {
            state.data = [];
            state.selectedRole = {};
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getRights.fulfilled, (state, action) => {
            state.data = action.payload;
        });
    }
});

export const { handleSelectedRole, clearRights, setRole, removeRight } = rightSlice.actions;

export default rightSlice.reducer;
