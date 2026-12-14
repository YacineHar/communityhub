import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchContacts = createAsyncThunk('contacts/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/contacts/index.php')
    return result.contacts
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const sendContactRequest = createAsyncThunk('contacts/send', async (receiverId, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/contacts/store.php', { receiver_id: receiverId })
    dispatch(fetchContacts())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const acceptContact = createAsyncThunk('contacts/accept', async (contactId, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/contacts/accept.php', { contact_id: contactId })
    dispatch(fetchContacts())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    list: [],
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.list = action.payload
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(sendContactRequest.pending, (state) => {
        state.error = null
      })
      .addCase(sendContactRequest.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(acceptContact.pending, (state) => {
        state.error = null
      })
      .addCase(acceptContact.rejected, (state, action) => {
        state.error = action.payload
      })
  }
})

export default contactsSlice.reducer
