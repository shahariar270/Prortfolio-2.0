import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api, AuthError } from '../../Pages/Admin/api'
import { snapshot, hasItems } from '../snapshot'

const toErrorPayload = (err) => ({ message: err.message, isAuthError: err instanceof AuthError })

// condition-gated: if projects are already cached, dispatching this is a no-op unless force=true
export const fetchProjects = createAsyncThunk(
    'projects/fetchProjects',
    async (force, { rejectWithValue }) => {
        try {
            return await api.projects()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (force, { getState }) => {
            if (force) return true
            const state = getState().projects
            return (!state.loaded || state.stale) && state.status !== 'loading'
        },
    }
)

export const saveProject = createAsyncThunk(
    'projects/saveProject',
    async ({ id, body }, { rejectWithValue }) => {
        try {
            return id ? await api.updateProject(id, body) : await api.createProject(body)
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

export const deleteProject = createAsyncThunk(
    'projects/deleteProject',
    async (id, { rejectWithValue }) => {
        try {
            await api.deleteProject(id)
            return id
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

const DEFAULT_PROJECTS = [
    {
        _id: 'p-hisabox',
        label: 'Hisabox',
        slug: 'hisabox',
        category: 'development',
        type: 'MERN Desktop & Web App',
        description:
            'A streamlined MERN financial management and expense tracker platform built by Shahariar for monitoring personal and business accounting.',
        technologies: ['MERN', 'React', 'Node.js', 'MongoDB'],
        liveDemo: 'https://expense-tracker-le1b.vercel.app/',
        image: '/projects/expense.jpg',
    },
    {
        _id: 'p-vireokit',
        label: 'VireoKit',
        slug: 'vireokit',
        category: 'design',
        type: 'Component Library',
        description:
            'A themeable React + SCSS component library published on npm — 17 components across primitives, overlays, and layout with built-in light/dark theming.',
        technologies: ['React', 'SCSS', 'Design Tokens'],
        liveDemo: 'https://vireo-kit.vercel.app/',
        image: '/projects/vireo-kit.jpg',
    },
    {
        _id: 'p-ecom',
        label: 'E-Commerce',
        slug: 'e-commerce',
        category: 'development',
        type: 'MERN Platform',
        description:
            'A full-stack MERN e-commerce platform with customer shopping flow, JWT authentication, and admin dashboard.',
        technologies: ['MERN', 'Redux Toolkit', 'MongoDB'],
        liveDemo: 'https://e-commerce-rho-three-41.vercel.app/',
        image: '/projects/ecom.jpg',
    },
]

const projectsSlice = createSlice({
    name: 'projects',
    initialState: {
        items: hasItems(snapshot.projects) ? snapshot.projects : [],
        loaded: hasItems(snapshot.projects),
        stale: hasItems(snapshot.projects),
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProjects.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(fetchProjects.fulfilled, (state, action) => {
                state.items = Array.isArray(action.payload) && action.payload.length > 0 ? action.payload : DEFAULT_PROJECTS
                state.loaded = true
                state.stale = false
                state.status = 'succeeded'
            })
            .addCase(fetchProjects.rejected, (state, action) => {
                // keep showing the snapshot rather than an error
                state.status = state.stale ? 'succeeded' : 'failed'
                state.error = action.payload?.message
                if (state.items.length === 0) {
                    state.items = DEFAULT_PROJECTS
                }
            })
            .addCase(saveProject.fulfilled, (state, action) => {
                const index = state.items.findIndex((project) => project._id === action.payload._id)
                if (index !== -1) state.items[index] = action.payload
                else state.items.unshift(action.payload)
            })
            .addCase(deleteProject.fulfilled, (state, action) => {
                state.items = state.items.filter((project) => project._id !== action.payload)
            })
    },
})

export default projectsSlice.reducer
