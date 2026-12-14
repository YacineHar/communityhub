import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import ContactPage from '../pages/ContactPage'
import DashboardPage from '../pages/DashboardPage'
import PremiumPage from '../pages/PremiumPage'
import SkillsPage from '../pages/SkillsPage'
import MySkillPage from '../pages/MySkillPage'
import ContactsPage from '../pages/ContactsPage'
import MessagesPage from '../pages/MessagesPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProtectedRoute from './ProtectedRoute'
import PremiumRoute from './PremiumRoute'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'skills', element: <SkillsPage /> },
      { path: 'dashboard', element: <ProtectedRoute><DashboardPage /></ProtectedRoute> },
      { path: 'premium', element: <ProtectedRoute><PremiumPage /></ProtectedRoute> },
      { path: 'my-skills', element: <PremiumRoute><MySkillPage /></PremiumRoute> },
      { path: 'contacts', element: <PremiumRoute><ContactsPage /></PremiumRoute> },
      { path: 'messages', element: <PremiumRoute><MessagesPage /></PremiumRoute> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
])

export default router
