import axios, { AxiosInstance, AxiosResponse } from 'axios'

// API Configuration
const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
}

// Create axios instance
const apiClient: AxiosInstance = axios.create(API_CONFIG)

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config

    // Handle 401 Unauthorized - try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        if (refreshToken) {
          const response = await axios.post(`${API_CONFIG.baseURL}/auth/refresh`, {
            refresh_token: refreshToken,
          })

          const { access_token } = response.data
          localStorage.setItem('token', access_token)
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${access_token}`
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  }
)

// API Service Class
export class ApiService {
  // Auth endpoints
  static async login(email: string, password: string, portal: 'admin' | 'employee') {
    const endpoint = portal === 'admin' 
      ? '/admin/auth/login'
      : '/employee/auth/login'
    
    const response = await apiClient.post(endpoint, { email, password })
    return response.data
  }

  static async register(userData: {
    first_name: string
    last_name: string
    email: string
    phone: string
    password: string
    organization_name: string
    role_level: number
  }) {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  }

  static async refreshToken(refreshToken: string) {
    const response = await apiClient.post('/auth/refresh', { refresh_token: refreshToken })
    return response.data
  }

  static async logout() {
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      // Continue with logout even if API call fails
    }
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
  }

  // User endpoints
  static async getCurrentUser() {
    const response = await apiClient.get('/auth/me')
    return response.data
  }

  static async updateProfile(userData: Partial<{
    first_name: string
    last_name: string
    email: string
    phone: string
  }>) {
    const response = await apiClient.put('/auth/profile', userData)
    return response.data
  }

  static async changePassword(passwordData: {
    current_password: string
    new_password: string
  }) {
    const response = await apiClient.put('/auth/change-password', passwordData)
    return response.data
  }

  // Admin endpoints
  static async getUsers(params?: {
    page?: number
    limit?: number
    search?: string
    role?: string
  }) {
    const response = await apiClient.get('/admin/users', { params })
    return response.data
  }

  static async createUser(userData: {
    first_name: string
    last_name: string
    email: string
    phone: string
    password: string
    role_level: number
    organization_id?: number
  }) {
    const response = await apiClient.post('/admin/users', userData)
    return response.data
  }

  static async updateUser(userId: number, userData: Partial<{
    first_name: string
    last_name: string
    email: string
    phone: string
    role_level: number
    is_active: boolean
  }>) {
    const response = await apiClient.put(`/admin/users/${userId}`, userData)
    return response.data
  }

  static async deleteUser(userId: number) {
    const response = await apiClient.delete(`/admin/users/${userId}`)
    return response.data
  }

  // Dashboard endpoints
  static async getDashboardStats(portal: 'admin' | 'employee') {
    const endpoint = portal === 'admin' 
      ? '/admin/dashboard/stats'
      : '/employee/dashboard/stats'
    
    const response = await apiClient.get(endpoint)
    return response.data
  }

  // Organization endpoints
  static async getOrganizations() {
    const response = await apiClient.get('/admin/organizations')
    return response.data
  }

  static async createOrganization(orgData: {
    name: string
    description?: string
    address?: string
    phone?: string
    email?: string
  }) {
    const response = await apiClient.post('/admin/organizations', orgData)
    return response.data
  }

  // Employee endpoints
  static async getEmployeeTasks() {
    const response = await apiClient.get('/employee/tasks')
    return response.data
  }

  static async updateTaskStatus(taskId: number, status: string) {
    const response = await apiClient.put(`/employee/tasks/${taskId}/status`, { status })
    return response.data
  }

  static async getEmployeeAttendance() {
    const response = await apiClient.get('/employee/attendance')
    return response.data
  }

  static async clockIn() {
    const response = await apiClient.post('/employee/attendance/clock-in')
    return response.data
  }

  static async clockOut() {
    const response = await apiClient.post('/employee/attendance/clock-out')
    return response.data
  }
}

// Error handling utilities
export const handleApiError = (error: any): string => {
  if (error.response?.data?.detail) {
    return error.response.data.detail
  }
  
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  
  if (error.message) {
    return error.message
  }
  
  return 'Terjadi kesalahan yang tidak diketahui'
}

// Export axios instance for custom requests
export { apiClient }

export default ApiService
