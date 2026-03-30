import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';

export const getCategory = createAsyncThunk('categorySlice/getCategory', async () => {
    try {
        let response = await axios.get('/service-category/list?limit=1000', {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = response.data?.data?.data || response.data?.data || [];
        // Map data to ensure it works properly with DataGrid/TreeList (requires id)
        const mappedCategories = data.map((item) => ({
            ...item,
            id: item.categoryId || item.id
        }));

        return Promise.resolve(mappedCategories);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const createCategory = createAsyncThunk('categorySlice/createCategory', async (data, { dispatch }) => {
    try {
        let response = await axios.post('/service-category/create', data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Category added successfully.');
        dispatch(getCategory());

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const getCategoryById = createAsyncThunk('categorySlice/getCategoryById', async (id) => {
    try {
        let response = await axios.get('/service-category/list/' + id, {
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

export const updateCategory = createAsyncThunk('categorySlice/updateCategory', async (data, { dispatch }) => {
    try {
        let response = await axios.put('/service-category/update/' + data.id, data?.data, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Category updated successfully.');
        // Instead of local modify, re-fetch to ensure parent/child tree hierarchy is synced
        dispatch(getCategory());
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const deleteCategory = createAsyncThunk('categorySlice/deleteCategory', async (deleteId, { dispatch }) => {
    try {
        let response = await axios.delete('/service-category/delete/' + deleteId, {
            headers: {
                'Content-Type': 'application/json'
            },
            loader: false
        });
        toast.success(response?.data?.message || 'Category deleted successfully.');
        dispatch(removeCategory(deleteId));
        return Promise.resolve(response);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const categorySlice = createSlice({
    name: 'categorySlice',
    initialState: {
        data: [],
        selectedCategory: {}
    },
    reducers: {
        handleSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload;
        },
        removeCategory: (state, action) => {
            state.data = state.data.filter((dt) => dt.id !== action.payload);
        },
        editCategory: (state, action) => {
            state.data = state.data.map((dt) => {
                if (dt.id !== action.payload.id) {
                    return dt;
                }
                return { ...dt, ...action.payload.data };
            });
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getCategory.fulfilled, (state, action) => {
            state.data = action?.payload;
            return;
        });
        builder.addCase(getCategoryById.fulfilled, (state, action) => {
            state.selectedCategory = action.payload;
            return;
        });
    }
});

export const { handleSelectedCategory, removeCategory, editCategory } = categorySlice.actions;

export default categorySlice.reducer;
