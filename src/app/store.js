import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import usersReducer from '../features/users/usersSlice'
import paymentsReducer from '../features/payments/paymentsSlice'
import skillsReducer from '../features/skills/skillsSlice'
import contactsReducer from '../features/contacts/contactsSlice'
import messagesReducer from '../features/messages/messagesSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    payments: paymentsReducer,
    skills: skillsReducer,
    contacts: contactsReducer,
    messages: messagesReducer
  }
})
