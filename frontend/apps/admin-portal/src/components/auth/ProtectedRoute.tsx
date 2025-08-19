import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@shared/hooks/useAuth'

interface ProtectedRouteProps {
  children: ReactNode
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { state } = useAuth()

  if (!state.isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  // Check if user has minimum level for admin portal (50+)
  if (state.user && state.user.role.level < 50) {
    return <Navigate to="/admin/login" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
