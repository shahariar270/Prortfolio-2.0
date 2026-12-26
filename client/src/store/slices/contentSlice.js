import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api, AuthError } from '../../Pages/Admin/api'
import { snapshot } from '../snapshot'

const toErrorPayload = (err) => ({ message: err.message, isAuthError: err instanceof AuthError })

export const fetchContent = createAsyncThunk(
    'content/fetchContent',
    async (_, { rejectWithValue }) => {
        try {
            return await api.content()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (_, { getState }) => {
            const state = getState().content
            return (!state.loaded || state.stale) && state.contentStatus !== 'loading'
        },
    }
)

export const fetchHeroContent = createAsyncThunk(
    'content/fetchHero',
    async (_, { rejectWithValue }) => {
        try {
            return await api.heroContent()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (_, { getState }) => {
            const c = getState().content
            return !c.heroLoaded && !c.loaded && c.heroStatus !== 'loading' && c.contentStatus !== 'loading'
        },
    }
)

export const fetchAboutContent = createAsyncThunk(
    'content/fetchAbout',
    async (_, { rejectWithValue }) => {
        try {
            return await api.aboutContent()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (_, { getState }) => {
            const c = getState().content
            return !c.aboutLoaded && !c.loaded && c.aboutStatus !== 'loading' && c.contentStatus !== 'loading'
        },
    }
)

export const fetchContactContent = createAsyncThunk(
    'content/fetchContact',
    async (_, { rejectWithValue }) => {
        try {
            return await api.contactContent()
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    },
    {
        condition: (_, { getState }) => {
            const c = getState().content
            return !c.contactLoaded && !c.loaded && c.contactStatus !== 'loading' && c.contentStatus !== 'loading'
        },
    }
)

export const updateContent = createAsyncThunk(
    'content/updateContent',
    async (body, { rejectWithValue }) => {
        try {
            return await api.updateContent(body)
        } catch (err) {
            return rejectWithValue(toErrorPayload(err))
        }
    }
)

const DEFAULT_HERO = {
    status: 'Full-Stack Software Developer · Business Software · AI Integration',
    headline: 'I Build Business Software That Solves Real Problems.',
    highlight: 'Real Problems.',
    bio: 'I help businesses turn complex workflows and technical challenges into reliable web applications, custom software systems, and practical AI-powered solutions.\n\nFrom backend architecture to user experience, I focus on building software that works reliably, scales thoughtfully, and solves meaningful problems.',
    roles: ['Business Applications · Custom Software · AI Integration'],
    stats: [],
}

const DEFAULT_ABOUT = {
    bio: "I'm Shahariar, a Software Developer focused on building practical web applications, business systems, and AI-powered solutions.\n\nI work with technologies such as React, Next.js, Express.js, PHP, and WordPress, with additional experience in backend engineering, APIs, databases, and application architecture.\n\nMy approach combines engineering fundamentals with business-oriented thinking. I aim to understand not only how a system should work, but also why it needs to exist and how it can create practical value.",
    experience: [
        {
            title: 'React Developer',
            company: 'Kodezen',
            period: 'December 2024 – Present',
            summary: 'Working on WordPress-based products and applications, contributing to frontend development, integrations, and ongoing product improvements.',
            points: [
                'Developing React-based interfaces and application features.',
                'Contributing to GemCRM plugin development.',
                'Working with WordPress and PHP integrations.',
                'Integrating APIs and handling frontend application data.',
            ],
            technologies: ['React', 'JavaScript', 'WordPress', 'PHP', 'Redux', 'Chakra UI', 'Formik', 'REST APIs'],
        },
    ],
    education: [
        { degree: 'B.Sc. in Computer Science & Engineering', status: 'currently pursuing' },
    ],
}

const DEFAULT_CONTACT = {
    intro: "Have a business challenge, a product idea, or an existing application that needs improvement?\n\nLet's discuss the problem and explore a practical technical solution.",
    email: 'dev.shahariar.official@gmail.com',
    phone: '+880 1410-270766',
    location: 'Jhenaidah, Bangladesh',
    social: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shahariar270/', icon: 'st-icon--linkedin' },
        { label: 'GitHub', href: 'https://github.com/shahariar270', icon: 'st-icon--github' },
        { label: 'Facebook', href: 'https://www.facebook.com/shahariar270/', icon: 'st-icon--facebook' },
    ],
}

// shared by fetch/update results and the build-time snapshot seed
const applyContent = (state, c) => {
    state.data = c
    if (c) {
        if (c.hero) {
            state.hero = { ...c.hero, resumeUrl: c.resumeUrl || c.hero?.resumeUrl || state.hero?.resumeUrl || '/resume.pdf' }
        }
        if (c.about) {
            state.about = c.about
        }
        if (c.contact) {
            state.contact = c.contact
        }
        if (c.footer) {
            state.footer = c.footer
        }
    }
    state.loaded = true
    state.heroLoaded = true
    state.aboutLoaded = true
    state.contactLoaded = true
}

const initialState = {
    data: null,
    loaded: false,
    contentStatus: 'idle',
    hero: DEFAULT_HERO,
    heroLoaded: false,
    heroStatus: 'idle',
    about: DEFAULT_ABOUT,
    aboutLoaded: false,
    aboutStatus: 'idle',
    contact: DEFAULT_CONTACT,
    footer: '© 2026 Shahariar — built with React, MERN & AI copilots.',
    contactLoaded: false,
    contactStatus: 'idle',
    stale: false,
}

// snapshot content is shown straight away, then refreshed by fetchContent
if (snapshot.content) {
    applyContent(initialState, snapshot.content)
    initialState.stale = true
}

const contentSlice = createSlice({
    name: 'content',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchContent.pending, (state) => {
                state.contentStatus = 'loading'
                if (!state.heroLoaded) state.heroStatus = 'loading'
                if (!state.aboutLoaded) state.aboutStatus = 'loading'
                if (!state.contactLoaded) state.contactStatus = 'loading'
            })
            .addCase(fetchContent.fulfilled, (state, action) => {
                applyContent(state, action.payload)
                state.stale = false
                state.contentStatus = 'succeeded'
                state.heroStatus = 'succeeded'
                state.aboutStatus = 'succeeded'
                state.contactStatus = 'succeeded'
            })
            .addCase(fetchContent.rejected, (state) => {
                // keep showing the snapshot rather than an error
                const status = state.stale ? 'succeeded' : 'failed'
                state.contentStatus = status
                state.heroStatus = status
                state.aboutStatus = status
                state.contactStatus = status
            })
            .addCase(fetchHeroContent.pending, (state) => {
                state.heroStatus = 'loading'
            })
            .addCase(fetchHeroContent.fulfilled, (state, action) => {
                if (action.payload) {
                    state.hero = action.payload
                }
                state.heroLoaded = true
                state.heroStatus = 'succeeded'
            })
            .addCase(fetchHeroContent.rejected, (state) => {
                state.heroStatus = 'failed'
            })
            .addCase(fetchAboutContent.pending, (state) => {
                state.aboutStatus = 'loading'
            })
            .addCase(fetchAboutContent.fulfilled, (state, action) => {
                if (action.payload) {
                    state.about = action.payload
                }
                state.aboutLoaded = true
                state.aboutStatus = 'succeeded'
            })
            .addCase(fetchAboutContent.rejected, (state) => {
                state.aboutStatus = 'failed'
            })
            .addCase(fetchContactContent.pending, (state) => {
                state.contactStatus = 'loading'
            })
            .addCase(fetchContactContent.fulfilled, (state, action) => {
                if (action.payload?.contact) {
                    state.contact = action.payload.contact
                }
                if (action.payload?.footer) {
                    state.footer = action.payload.footer
                }
                state.contactLoaded = true
                state.contactStatus = 'succeeded'
            })
            .addCase(fetchContactContent.rejected, (state) => {
                state.contactStatus = 'failed'
            })
            .addCase(updateContent.fulfilled, (state, action) => {
                applyContent(state, action.payload)
                state.stale = false
            })
    },
})

export default contentSlice.reducer
