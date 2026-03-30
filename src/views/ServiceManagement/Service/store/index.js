import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';

export const getService = createAsyncThunk('serviceSlice/getService', async () => {
    try {
        let response = await axios.get('/service/list?limit=1000', {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = response.data?.data?.data || response.data?.data || [];
        // Map data to ensure it works properly with DataGrid/TreeList (requires id)
        const mappedServices = data.map((item) => ({
            ...item,
            id: item.serviceId || item.id
        }));

        return Promise.resolve(mappedServices);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const createService = createAsyncThunk('serviceSlice/createService', async (data, { dispatch }) => {
    try {
        let response = await axios.post('/service/create', data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Service added successfully.');
        dispatch(getService());

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const getServiceById = createAsyncThunk('serviceSlice/getServiceById', async (id) => {
    try {
        let response = await axios.get('/service/list/' + id, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: true
        });
        return Promise.resolve(response.data?.data);
    } catch (err) {
        toast.error(err.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const updateService = createAsyncThunk('serviceSlice/updateService', async (data, { dispatch }) => {
    try {
        let response = await axios.put('/service/update/' + data.id, data?.data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Service updated successfully.');
        dispatch(getService());
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const deleteService = createAsyncThunk('serviceSlice/deleteService', async (deleteId, { dispatch }) => {
    try {
        let response = await axios.delete('/service/delete/' + deleteId, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Service deleted successfully.');
        dispatch(removeService(deleteId));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const serviceSlice = createSlice({
    name: 'serviceSlice',
    initialState: {
        data: [],
        selectedService: {}
    },
    reducers: {
        handleSelectedService: (state, action) => {
            state.selectedService = action.payload;
        },
        removeService: (state, action) => {
            state.data = state.data.filter((dt) => dt.id !== action.payload);
        },
        editService: (state, action) => {
            state.data = state.data.map((dt) => {
                if (dt.id !== action.payload.id) {
                    return dt;
                }
                return { ...dt, ...action.payload.data };
            });
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getService.fulfilled, (state, action) => {
            state.data = action?.payload;
            return;
        });
        builder.addCase(getServiceById.fulfilled, (state, action) => {
            state.selectedService = action.payload;
            return;
        });
    }
});

export const { handleSelectedService, removeService, editService } = serviceSlice.actions;

export default serviceSlice.reducer;
