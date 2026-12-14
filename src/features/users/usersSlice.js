import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet } from '../../services/api'

export const fetchUsers = createAsyncThunk('users/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await apiGet('/users/index.php')
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    error: null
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
  }
})

export default usersSlice.reducer
