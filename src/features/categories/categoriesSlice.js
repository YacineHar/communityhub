import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchCategories = createAsyncThunk('categories/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/categories/index.php')
    return result.categories
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const createCategory = createAsyncThunk('categories/create', async (data, { dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/categories/store.php', data)
    dispatch(fetchCategories())
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    list: [],
    error: null,
    created: false
  },
  reducers: {
    resetCategoryMessage: (state) => {
      state.error = null
      state.created = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.list = action.payload
      })
      .addCase(createCategory.pending, (state) => {
        state.error = null
        state.created = false
      })
      .addCase(createCategory.fulfilled, (state) => {
        state.created = true
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.error = action.payload
      })
  }
})

export const { resetCategoryMessage } = categoriesSlice.actions

export default categoriesSlice.reducer
