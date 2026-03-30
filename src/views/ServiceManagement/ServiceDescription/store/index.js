import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';

export const getAllServiceDescriptions = createAsyncThunk('serviceDescriptionSlice/getAllServiceDescriptions', async () => {
    try {
        let response = await axios.get('/service-description/all', {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = response.data?.data?.data || response.data?.data || [];
        const dataArray = Array.isArray(data) ? data : [];
        const mappedData = dataArray.map((item) => ({
            ...item,
            id: item.serviceDescriptionId || item.id || item._id
        }));

        return Promise.resolve(mappedData);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const getServiceDescriptionsByService = createAsyncThunk(
    'serviceDescriptionSlice/getServiceDescriptionsByService',
    async (serviceId) => {
        try {
            let response = await axios.get(`/service-description/service/${serviceId}`, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = response.data?.data?.data || response.data?.data || [];
            const dataArray = Array.isArray(data) ? data : [];
            const mappedData = dataArray.map((item) => ({
                ...item,
                id: item.serviceDescriptionId || item.id || item._id
            }));

            return Promise.resolve(mappedData);
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Something went wrong!');
            return Promise.reject(err);
        }
    }
);

export const createServiceDescription = createAsyncThunk('serviceDescriptionSlice/createServiceDescription', async (data, { dispatch }) => {
    try {
        let response = await axios.post('/service-description/create', data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Service Description added successfully.');
        dispatch(getAllServiceDescriptions());

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const updateServiceDescription = createAsyncThunk(
    'serviceDescriptionSlice/updateServiceDescription',
    async ({ id, data }, { dispatch }) => {
        try {
            let response = await axios.put(`/service-description/${id}`, data, {
                headers: {
                    'Content-Type': 'application/json'
                },
                loader: false
            });
            toast.success(response?.data?.message || 'Service Description updated successfully.');
            dispatch(getAllServiceDescriptions());
            return Promise.resolve(response);
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Something went wrong!');
            return Promise.reject(err);
        }
    }
);

export const deleteServiceDescription = createAsyncThunk('serviceDescriptionSlice/deleteServiceDescription', async (id, { dispatch }) => {
    try {
        let response = await axios.delete(`/service-description/${id}`, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Service Description deleted successfully.');
        dispatch(removeServiceDescription(id));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const serviceDescriptionSlice = createSlice({
    name: 'serviceDescriptionSlice',
    initialState: {
        data: [],
        selectedServiceDescription: {}
    },
    reducers: {
        handleSelectedServiceDescription: (state, action) => {
            state.selectedServiceDescription = action.payload;
        },
        removeServiceDescription: (state, action) => {
            state.data = state.data.filter((dt) => dt.id !== action.payload);
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllServiceDescriptions.fulfilled, (state, action) => {
            state.data = action?.payload || [];
            return;
        });
        builder.addCase(getServiceDescriptionsByService.fulfilled, (state, action) => {
            state.data = action?.payload || [];
            return;
        });
    }
});

export const { handleSelectedServiceDescription, removeServiceDescription } = serviceDescriptionSlice.actions;

export default serviceDescriptionSlice.reducer;
