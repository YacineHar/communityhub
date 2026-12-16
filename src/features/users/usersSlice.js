import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchUsers = createAsyncThunk('users/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/users/index.php')
    return result.users
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const likeUser = createAsyncThunk('users/like', async (userId, { rejectWithValue }) => {
  try {
    await apiPost('/users/like.php', { liked_user_id: userId })
    return userId
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    liked: [],
    error: null,
    likeError: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.list = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(likeUser.pending, (state) => {
        state.likeError = null
      })
      .addCase(likeUser.fulfilled, (state, action) => {
        state.liked.push(action.payload)
      })
      .addCase(likeUser.rejected, (state, action) => {
        state.likeError = action.payload
      })
  }
})

export default usersSlice.reducer
