import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import ApiService, { handleApiError } from '../services/api'

// Types
interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  role: {
    id: number
    name: string
    level: number
  }
  organization?: {
    id: number
    name: string
  }
  is_active: boolean
  created_at: string
  updated_at: string
}

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_TOKENS'; payload: { token: string; refreshToken: string } }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_LOADING' }

// Initial state
const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  refreshToken: localStorage.getItem('refreshToken'),
  isAuthenticated: false,
  isLoading: true,
  error: null,
}

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: true }
    case 'SET_TOKENS':
      return { 
        ...state, 
        token: action.payload.token, 
        refreshToken: action.payload.refreshToken 
      }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      }
    case 'CLEAR_LOADING':
      return { ...state, isLoading: false }
    default:
      return state
  }
}

// Context
interface AuthContextType {
  state: AuthState
  login: (email: string, password: string, portal: 'admin' | 'employee') => Promise<void>
  logout: () => Promise<void>
  refreshAuth: () => Promise<void>
  getCurrentUser: () => Promise<void>
  clearError: () => void
  hasPermission: (permission: string) => boolean
  hasRole: (roleName: string) => boolean
  hasMinimumLevel: (level: number) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Provider
interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token')
      if (token) {
        try {
          await getCurrentUser()
        } catch (error) {
          // Token is invalid, clear it
          localStorage.removeItem('token')
          localStorage.removeItem('refreshToken')
          dispatch({ type: 'CLEAR_LOADING' })
        }
      } else {
        dispatch({ type: 'CLEAR_LOADING' })
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string, portal: 'admin' | 'employee') => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'CLEAR_ERROR' })

      const response = await ApiService.login(email, password, portal)
      const { user, access_token, refresh_token } = response

      // Validate role level for admin portal
      if (portal === 'admin' && user.role.level < 50) {
        throw new Error('Insufficient permissions for admin portal')
      }

      // Store tokens
      localStorage.setItem('token', access_token)
      localStorage.setItem('refreshToken', refresh_token)

      dispatch({ type: 'SET_TOKENS', payload: { token: access_token, refreshToken: refresh_token } })
      dispatch({ type: 'SET_USER', payload: user })

    } catch (error: any) {
      const errorMessage = handleApiError(error)
      dispatch({ type: 'SET_ERROR', payload: errorMessage })
      throw new Error(errorMessage)
    }
  }

  const logout = async () => {
    try {
      await ApiService.logout()
    } catch (error) {
      // Continue with logout even if API call fails
    }
    
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    dispatch({ type: 'LOGOUT' })
  }

  const refreshAuth = async () => {
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    try {
      const response = await ApiService.refreshToken(refreshToken)
      const { access_token, refresh_token } = response

      localStorage.setItem('token', access_token)
      localStorage.setItem('refreshToken', refresh_token)

      dispatch({ type: 'SET_TOKENS', payload: { token: access_token, refreshToken: refresh_token } })
    } catch (error: any) {
      // Refresh failed, logout user
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      dispatch({ type: 'LOGOUT' })
      throw error
    }
  }

  const getCurrentUser = async () => {
    try {
      const user = await ApiService.getCurrentUser()
      dispatch({ type: 'SET_USER', payload: user })
    } catch (error: any) {
      // User fetch failed, logout
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      dispatch({ type: 'LOGOUT' })
      throw error
    }
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const hasPermission = (permission: string): boolean => {
    if (!state.user) return false
    // Implement permission checking logic based on your backend
    return state.user.role.level >= 50 // Example: admin level check
  }

  const hasRole = (roleName: string): boolean => {
    if (!state.user) return false
    return state.user.role.name.toLowerCase() === roleName.toLowerCase()
  }

  const hasMinimumLevel = (level: number): boolean => {
    if (!state.user) return false
    return state.user.role.level >= level
  }

  const value: AuthContextType = {
    state,
    login,
    logout,
    refreshAuth,
    getCurrentUser,
    clearError,
    hasPermission,
    hasRole,
    hasMinimumLevel,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Convenience hook for getting user info
export const useUser = () => {
  const { state } = useAuth();
  return state.user;
};

// Convenience hook for checking authentication status
export const useIsAuthenticated = () => {
  const { state } = useAuth();
  return state.isAuthenticated;
};

export default useAuth;
