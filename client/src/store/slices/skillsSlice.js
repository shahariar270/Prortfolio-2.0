import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api, AuthError } from '../../Pages/Admin/api'
import { snapshot, hasItems } from '../snapshot'

const toErrorPayload = (err) => ({ message: err.message, isAuthError: err instanceof AuthError })

// condition-gated: if skills are already cached, dispatching this is a no-op
// (snapshot-seeded skills are `stale`, so they still get refreshed once)
export const fetchSkills = createAsyncThunk(
    'skills/fetchSkills',
    async (_, { rejectWithValue }) => {
        try {
            return await api.skills()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (_, { getState }) => {
            const state = getState().skills
            return (!state.loaded || state.stale) && state.status !== 'loading'
        },
    }
)

export const adjustSkillLevel = createAsyncThunk(
    'skills/adjustLevel',
    async ({ id, delta }, { rejectWithValue }) => {
        try {
            return await api.adjustSkillLevel(id, delta)
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

export const createSkill = createAsyncThunk(
    'skills/createSkill',
    async (body, { rejectWithValue }) => {
        try {
            return await api.createSkill(body)
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

export const deleteSkill = createAsyncThunk(
    'skills/deleteSkill',
    async (id, { rejectWithValue }) => {
        try {
            await api.deleteSkill(id)
            return id
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

const skillsSlice = createSlice({
    name: 'skills',
    initialState: hasItems(snapshot.skills)
        ? { items: snapshot.skills, loaded: true, stale: true, status: 'idle' }
        : { items: [], loaded: false, stale: false, status: 'idle' },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSkills.pending, (state) => {
                state.status = 'loading'
            })
            .addCase(fetchSkills.fulfilled, (state, action) => {
                state.items = action.payload
                state.loaded = true
                state.stale = false
                state.status = 'succeeded'
            })
            .addCase(fetchSkills.rejected, (state) => {
                // keep showing the snapshot rather than an error
                state.status = state.stale ? 'succeeded' : 'failed'
            })
            .addCase(adjustSkillLevel.fulfilled, (state, action) => {
                const index = state.items.findIndex((skill) => skill._id === action.payload._id)
                if (index !== -1) state.items[index] = action.payload
            })
            .addCase(createSkill.fulfilled, (state, action) => {
                state.items.push(action.payload)
            })
            .addCase(deleteSkill.fulfilled, (state, action) => {
                state.items = state.items.filter((skill) => skill._id !== action.payload)
            })
    },
})

export default skillsSlice.reducer
