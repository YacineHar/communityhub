import { createSlice } from '@reduxjs/toolkit'

const saved = localStorage.getItem('moderations')

const moderationSlice = createSlice({
  name: 'moderation',
  initialState: {
    list: saved ? JSON.parse(saved) : []
  },
  reducers: {
    requestModeration: (state, action) => {
      const exists = state.list.some((item) => item.message.id === action.payload.message.id)
      if (!exists) {
        state.list.push({
          message: action.payload.message,
          event_id: action.payload.event_id,
          event_name: action.payload.event_name,
          status: 'pending'
        })
        localStorage.setItem('moderations', JSON.stringify(state.list))
      }
    },
    validateModeration: (state, action) => {
      const item = state.list.find((moderation) => moderation.message.id === action.payload)
      if (item) {
        item.status = 'deleted'
        localStorage.setItem('moderations', JSON.stringify(state.list))
      }
    },
    refuseModeration: (state, action) => {
      state.list = state.list.filter((moderation) => moderation.message.id !== action.payload)
      localStorage.setItem('moderations', JSON.stringify(state.list))
    }
  }
})

export const { requestModeration, validateModeration, refuseModeration } = moderationSlice.actions

export default moderationSlice.reducer
