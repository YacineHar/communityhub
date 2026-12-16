import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'
import { fetchMe } from '../auth/authSlice'

export const goPremium = createAsyncThunk('payments/premium', async (data, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/payments/premium.php', data)
    dispatch(fetchMe())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchPayments = createAsyncThunk('payments/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/payments/index.php')
    return result.payments
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: {
    list: [],
    loading: false,
    error: null,
    success: false,
    payoutDate: localStorage.getItem('payoutDate')
  },
  reducers: {
    resetPayment: (state) => {
      state.error = null
      state.success = false
    },
    requestPayout: (state) => {
      const date = new Date().toLocaleDateString('fr-FR')
      state.payoutDate = date
      localStorage.setItem('payoutDate', date)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(goPremium.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(goPremium.fulfilled, (state) => {
        state.loading = false
        state.success = true
      })
      .addCase(goPremium.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.list = action.payload
      })
  }
})

export const { resetPayment, requestPayout } = paymentsSlice.actions

export default paymentsSlice.reducer
