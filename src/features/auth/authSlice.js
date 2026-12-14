import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    return await apiPost('/auth/register.php', data)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const loginUser = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    return await apiPost('/auth/login.php', data)
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/users/me.php')
    return result.user
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    await apiPost('/auth/logout.php', {})
  } catch (error) {
    console.log(error.message)
  }
})

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
  registered: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    resetAuthMessage: (state) => {
      state.error = null
      state.registered = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.registered = false
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
        state.registered = true
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null
        state.token = null
        localStorage.removeItem('token')
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        localStorage.removeItem('token')
      })
  }
})

export const { resetAuthMessage } = authSlice.actions

export default authSlice.reducer
