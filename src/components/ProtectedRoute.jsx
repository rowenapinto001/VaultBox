import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Message from './Message.jsx'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <Message tone="info">Checking your session...</Message>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
