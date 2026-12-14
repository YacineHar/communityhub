import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function PremiumRoute({ children }) {
  const token = useSelector((state) => state.auth.token)
  const user = useSelector((state) => state.auth.user)

  if (!token) {
    return <Navigate to='/login' />
  }

  if (!user) {
    return <p className='text-center'>Chargement...</p>
  }

  if (Number(user.is_premium) !== 1) {
    return <Navigate to='/premium' />
  }

  return children
}
