import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@shared/hooks/useAuth'

interface ProtectedRouteProps {
  children: ReactNode
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { state } = useAuth()

  if (!state.isAuthenticated) {
    return <Navigate to="/employee/login" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
