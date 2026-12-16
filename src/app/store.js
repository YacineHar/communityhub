import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import usersReducer from '../features/users/usersSlice'
import paymentsReducer from '../features/payments/paymentsSlice'
import skillsReducer from '../features/skills/skillsSlice'
import contactsReducer from '../features/contacts/contactsSlice'
import messagesReducer from '../features/messages/messagesSlice'
import eventsReducer from '../features/events/eventsSlice'
import categoriesReducer from '../features/categories/categoriesSlice'
import moderationReducer from '../features/moderation/moderationSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    payments: paymentsReducer,
    skills: skillsReducer,
    contacts: contactsReducer,
    messages: messagesReducer,
    events: eventsReducer,
    categories: categoriesReducer,
    moderation: moderationReducer
  }
})
