import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchEvents = createAsyncThunk('events/fetchAll', async (filters, { rejectWithValue }) => {
  try {
    let url = '/events/index.php?'

    if (filters.q) {
      url += `q=${filters.q}&`
    }
    if (filters.category_id) {
      url += `category_id=${filters.category_id}&`
    }
    if (filters.type) {
      url += `type=${filters.type}&`
    }
    if (filters.price_type) {
      url += `price_type=${filters.price_type}&`
    }
    if (filters.date_filter) {
      url += `date_filter=${filters.date_filter}`
    }

    const result = await apiGet(url)
    return result.events
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchEvent = createAsyncThunk('events/fetchOne', async (id, { rejectWithValue }) => {
  try {
    return await apiGet(`/events/show.php?id=${id}`)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const createEvent = createAsyncThunk('events/create', async (data, { rejectWithValue }) => {
  try {
    return await apiPost('/events/store.php', data)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const registerToEvent = createAsyncThunk('events/register', async (data, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/events/register.php', data)
    dispatch(fetchEvent(data.event_id))
    dispatch(fetchMyRegistrations())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const postEventMessage = createAsyncThunk('events/message', async (data, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/events/message.php', data)
    dispatch(fetchEvent(data.event_id))
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchMyRegistrations = createAsyncThunk('events/myRegistrations', async (_, { getState, rejectWithValue }) => {
  try {
    const userId = getState().auth.user.id
    const result = await apiGet(`/events/index.php?registered_user_id=${userId}`)
    return result.events
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchDashboardEvents = createAsyncThunk('events/dashboard', async (_, { getState, rejectWithValue }) => {
  try {
    const userId = getState().auth.user.id

    const regUpcoming = await apiGet(`/events/index.php?registered_user_id=${userId}&date_filter=upcoming`)
    const regPast = await apiGet(`/events/index.php?registered_user_id=${userId}&date_filter=past`)
    const myUpcoming = await apiGet(`/events/index.php?creator_id=${userId}&date_filter=upcoming`)
    const myPast = await apiGet(`/events/index.php?creator_id=${userId}&date_filter=past`)

    return {
      regUpcoming: regUpcoming.events,
      regPast: regPast.events,
      myUpcoming: myUpcoming.events,
      myPast: myPast.events
    }
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const eventsSlice = createSlice({
  name: 'events',
  initialState: {
    list: [],
    current: null,
    messages: [],
    myRegistrations: [],
    dashboard: {
      regUpcoming: [],
      regPast: [],
      myUpcoming: [],
      myPast: []
    },
    loading: false,
    error: null,
    actionError: null,
    created: false,
    registered: false
  },
  reducers: {
    resetEventMessage: (state) => {
      state.actionError = null
      state.created = false
      state.registered = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchEvent.pending, (state) => {
        state.error = null
      })
      .addCase(fetchEvent.fulfilled, (state, action) => {
        state.current = action.payload.event
        state.messages = action.payload.messages
      })
      .addCase(fetchEvent.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(createEvent.pending, (state) => {
        state.actionError = null
        state.created = false
      })
      .addCase(createEvent.fulfilled, (state) => {
        state.created = true
      })
      .addCase(createEvent.rejected, (state, action) => {
        state.actionError = action.payload
      })
      .addCase(registerToEvent.pending, (state) => {
        state.actionError = null
        state.registered = false
      })
      .addCase(registerToEvent.fulfilled, (state) => {
        state.registered = true
      })
      .addCase(registerToEvent.rejected, (state, action) => {
        state.actionError = action.payload
      })
      .addCase(postEventMessage.pending, (state) => {
        state.actionError = null
      })
      .addCase(postEventMessage.rejected, (state, action) => {
        state.actionError = action.payload
      })
      .addCase(fetchMyRegistrations.fulfilled, (state, action) => {
        state.myRegistrations = action.payload
      })
      .addCase(fetchDashboardEvents.fulfilled, (state, action) => {
        state.dashboard = action.payload
      })
  }
})

export const { resetEventMessage } = eventsSlice.actions

export default eventsSlice.reducer
