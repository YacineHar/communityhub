import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchSkills = createAsyncThunk('skills/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const result = await apiGet('/skills/index.php')
    return result.skills
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const fetchMySkills = createAsyncThunk('skills/fetchMine', async (userId, { rejectWithValue }) => {
  try {
    const result = await apiGet(`/skills/index.php?user_id=${userId}`)
    return result.skills
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

export const addSkill = createAsyncThunk('skills/add', async (data, { getState, dispatch, rejectWithValue }) => {
  try {
    const result = await apiPost('/skills/store.php', data)
    dispatch(fetchMySkills(getState().auth.user.id))
    return result
  } catch (error) {
    return rejectWithValue(error.message)
  }
})

const skillsSlice = createSlice({
  name: 'skills',
  initialState: {
    list: [],
    mine: [],
    loading: false,
    error: null,
    added: false
  },
  reducers: {
    resetSkillMessage: (state) => {
      state.error = null
      state.added = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkills.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSkills.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchSkills.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchMySkills.fulfilled, (state, action) => {
        state.mine = action.payload
      })
      .addCase(addSkill.pending, (state) => {
        state.error = null
        state.added = false
      })
      .addCase(addSkill.fulfilled, (state) => {
        state.added = true
      })
      .addCase(addSkill.rejected, (state, action) => {
        state.error = action.payload
      })
  }
})

export const { resetSkillMessage } = skillsSlice.actions

export default skillsSlice.reducer
