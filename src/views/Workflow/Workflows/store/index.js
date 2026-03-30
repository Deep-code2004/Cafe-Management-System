import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
import queryString from 'query-string';
import ace from 'react-ace';

export const getWorkflow = createAsyncThunk('workflowslice/getworkflow', async () => {
    try {
        const params = new URLSearchParams(location.search);

        const paramsObj = {
            name: params.get('name') || '',
            order: params.get('order') || '',
            orderBy: params.get('orderBy') || '',
            createdBy: params.get('createdBy') || '',
            limit: params.get('limit') || '',
            offset: params.get('offset') || ''
        };

        // console.log('Params :', paramsObj);

        const response = await axios.get(`/get-workflow`, {
            params: paramsObj,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // console.log(response);

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(err);
    }
});

export const deleteWorkflow = createAsyncThunk('workflowslice/deleteworkflow', async (data, { dispatch }) => {
    try {
        const response = await axios.delete(`/delete-workflow/${data}`, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        dispatch(DeleteWorkflow(data));
        return Promise.resolve(response);
    } catch (error) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(error);
    }
});

export const getWorkflowById = createAsyncThunk('workflowslice/getworkflowbyid', async (data) => {
    try {
        const response = await axios.get(`/get-workflow/${data}`, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // console.log('Workflow Backend : ', response.data);
        return Promise.resolve(response.data);
    } catch (error) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(error);
    }
});

export const createWorkflow = createAsyncThunk('workflowslice/createworkflow', async (data) => {
    try {
        const response = await axios.post(
            `/create-workflow`,
            { name: data.name, stages: data.stages.map((stage) => ({ stageId: stage.stageId, stageLevel: stage.stageLevel })) },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        return Promise.resolve(response.data);
    } catch (err) {
        toast.error(err?.response?.data?.fields[0].msg || 'Something went wrong!');
        console.log('Error : ', err);
        return Promise.reject(err);
    }
});

export const editWorkflow = createAsyncThunk('workflowslice/editworkflow', async (data) => {
    try {
        console.log('Data ', data);
        const Data = {
            id: data.id,
            name: data.workflowName,
            stages: data.stages.map((stage) => ({ stageId: stage.stageId, stageLevel: stage.stageLevel }))
        };

        console.log('Data final : ', Data);
        const response = await axios.put(
            `/update-workflow/${data.id}`,
            { name: data.name, stages: data.stages.map((stage) => ({ stageId: stage.stageId, stageLevel: stage.stageLevel })) },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Response : ', response);
        return Promise.resolve(response.data);
    } catch (error) {
        toast.error(err?.response?.data?.message || 'Something went wrong!');
        return Promise.reject(error);
    }
});

export const workflowSlice = createSlice({
    name: 'workflowslice',
    initialState: {
        data: {
            total: 0,
            Workflows: []
        },
        selectedWorkflow: {}
    },
    reducers: {
        DeleteWorkflow: (state, action) => {
            state.data.Workflows = state.data.Workflows.filter((dt) => dt.id != action.payload);
            // state.data.total=state.data.total-1;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getWorkflow.fulfilled, (state, action) => {
            if (action.payload.Workflows === undefined) {
                // console.log('Payload :', action.payload);
                state.data = action.payload;
                return;
            }

            // console.log('Payload :', action.payload);
            state.data.total = action.payload.total;
            // const data = action.payload;
            state.data.Workflows = action.payload.Workflows.map((data) => ({
                id: data.id,
                name: data.name,
                createdBy: data.CreatedByUser.fullName,
                createdAt: data.createdAt,
                stages: data.Stages.map((stage) => ({ id: stage.Stage.id, name: stage.Stage.stageName }))
            }));

            console.log('Payload :', action.payload);
        });
        builder.addCase(getWorkflowById.fulfilled, (state, action) => {
            state.selectedWorkflow = {
                id: action.payload.id,
                workflowName: action.payload.name,
                stages: action.payload.Stages.map((stage) => ({
                    stageId: stage.stageId,
                    stageLevel: stage.stageLevel,
                    stageName: stage.Stage.stageName
                }))
            };
            // console.log('Redux Workflow : ', state.selectedWorkflow);
            return;
        });
        // builder.addCase(createWorkflow.fulfilled)
    }
});

export const { DeleteWorkflow } = workflowSlice.actions;
export default workflowSlice.reducer;
