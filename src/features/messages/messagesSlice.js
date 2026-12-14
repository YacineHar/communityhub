import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchReceivedMessages = createAsyncThunk('messages/fetchReceived', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/messages/index.php')
    return result.messages
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchSentMessages = createAsyncThunk('messages/fetchSent', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/messages/index.php?type=sent')
    return result.messages
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const sendMessage = createAsyncThunk('messages/send', async (data, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/messages/send.php', data)
    dispatch(fetchSentMessages())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const messagesSlice = createSlice({
  name: 'messages',
  initialState: {
    received: [],
    sent: [],
    error: null,
    success: false
  },
  reducers: {
    resetMessage: (state) => {
      state.error = null
      state.success = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReceivedMessages.fulfilled, (state, action) => {
        state.received = action.payload
      })
      .addCase(fetchReceivedMessages.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(fetchSentMessages.fulfilled, (state, action) => {
        state.sent = action.payload
      })
      .addCase(sendMessage.pending, (state) => {
        state.error = null
        state.success = false
      })
      .addCase(sendMessage.fulfilled, (state) => {
        state.success = true
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.error = action.payload
      })
  }
})

export const { resetMessage } = messagesSlice.actions

export default messagesSlice.reducer
