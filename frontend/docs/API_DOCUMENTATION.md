# 🔗 RESTful API Documentation - KSM Grup

## 📋 Overview

Sistem KSM Grup menggunakan RESTful API yang terstruktur dengan baik untuk komunikasi antara frontend dan backend.

## 🌐 Base URL

```
Development: http://localhost:8000/api
Production: https://api.ksmgrup.com/api
```

## 🔐 Authentication

### JWT Token Flow
1. **Login** → Mendapatkan `access_token` dan `refresh_token`
2. **Request** → Include `Authorization: Bearer <access_token>`
3. **Refresh** → Gunakan `refresh_token` untuk mendapatkan `access_token` baru
4. **Logout** → Invalidate tokens

### Headers
```http
Content-Type: application/json
Authorization: Bearer <access_token>
```

## 📚 API Endpoints

### 🔑 Authentication Endpoints

#### POST `/auth/login`
Login user ke sistem.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "08123456789",
    "role": {
      "id": 1,
      "name": "Super Admin",
      "level": 100
    },
    "organization": {
      "id": 1,
      "name": "KSM Grup"
    },
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  },
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

#### POST `/auth/register`
Registrasi user baru (Super Admin only).

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "08123456789",
  "password": "Password123!",
  "organization_name": "KSM Grup",
  "role_level": 100
}
```

#### POST `/auth/refresh`
Refresh access token menggunakan refresh token.

**Request Body:**
```json
{
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

#### POST `/auth/logout`
Logout user dan invalidate tokens.

#### GET `/auth/me`
Mendapatkan data user yang sedang login.

#### PUT `/auth/profile`
Update profile user.

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "08123456789"
}
```

#### PUT `/auth/change-password`
Ganti password user.

**Request Body:**
```json
{
  "current_password": "oldpassword123",
  "new_password": "newpassword123"
}
```

### 👥 Admin Endpoints

#### GET `/admin/users`
Mendapatkan daftar users dengan pagination dan filter.

**Query Parameters:**
- `page` (optional): Halaman (default: 1)
- `limit` (optional): Jumlah item per halaman (default: 10)
- `search` (optional): Search by name/email
- `role` (optional): Filter by role

**Response:**
```json
{
  "users": [
    {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "email": "john@example.com",
      "phone": "08123456789",
      "role": {
        "id": 1,
        "name": "Super Admin",
        "level": 100
      },
      "organization": {
        "id": 1,
        "name": "KSM Grup"
      },
      "is_active": true,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

#### POST `/admin/users`
Membuat user baru.

**Request Body:**
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane@example.com",
  "phone": "08123456788",
  "password": "Password123!",
  "role_level": 50,
  "organization_id": 1
}
```

#### PUT `/admin/users/{user_id}`
Update data user.

**Request Body:**
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane@example.com",
  "phone": "08123456788",
  "role_level": 50,
  "is_active": true
}
```

#### DELETE `/admin/users/{user_id}`
Hapus user.

#### GET `/admin/dashboard/stats`
Mendapatkan statistik dashboard admin.

**Response:**
```json
{
  "total_users": 150,
  "active_users": 120,
  "total_organizations": 5,
  "revenue": 50000000,
  "system_status": "online"
}
```

#### GET `/admin/organizations`
Mendapatkan daftar organizations.

#### POST `/admin/organizations`
Membuat organization baru.

**Request Body:**
```json
{
  "name": "KSM Grup",
  "description": "Perusahaan teknologi terkemuka",
  "address": "Jl. Sudirman No. 123",
  "phone": "021-1234567",
  "email": "info@ksmgrup.com"
}
```

### 👨‍💼 Employee Endpoints

#### GET `/employee/dashboard/stats`
Mendapatkan statistik dashboard employee.

**Response:**
```json
{
  "today_tasks": 5,
  "completed_tasks": 3,
  "work_hours": 8.5,
  "leave_balance": 12,
  "performance_score": 85
}
```

#### GET `/employee/tasks`
Mendapatkan daftar tasks employee.

**Response:**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Complete project report",
      "description": "Finish the monthly project report",
      "status": "in_progress",
      "priority": "high",
      "due_date": "2024-12-31T23:59:59Z",
      "created_at": "2024-12-01T00:00:00Z"
    }
  ]
}
```

#### PUT `/employee/tasks/{task_id}/status`
Update status task.

**Request Body:**
```json
{
  "status": "completed"
}
```

#### GET `/employee/attendance`
Mendapatkan data attendance employee.

**Response:**
```json
{
  "attendance": [
    {
      "id": 1,
      "date": "2024-12-01",
      "clock_in": "08:00:00",
      "clock_out": "17:00:00",
      "total_hours": 9.0,
      "status": "present"
    }
  ]
}
```

#### POST `/employee/attendance/clock-in`
Clock in employee.

#### POST `/employee/attendance/clock-out`
Clock out employee.

## 🚨 Error Responses

### Standard Error Format
```json
{
  "detail": "Error message",
  "status_code": 400,
  "timestamp": "2024-12-01T00:00:00Z"
}
```

### Common HTTP Status Codes

- **200** - Success
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **422** - Validation Error
- **500** - Internal Server Error

### Validation Error Example
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "field required",
      "type": "value_error.missing"
    },
    {
      "loc": ["body", "password"],
      "msg": "ensure this value has at least 6 characters",
      "type": "value_error.any_str.min_length",
      "ctx": {
        "limit_value": 6
      }
    }
  ]
}
```

## 🔒 Security

### Rate Limiting
- **Login**: 5 attempts per 15 minutes
- **API Calls**: 1000 requests per hour per user

### CORS Configuration
```javascript
{
  "origins": ["http://localhost:3000", "http://localhost:3001"],
  "methods": ["GET", "POST", "PUT", "DELETE"],
  "headers": ["Content-Type", "Authorization"]
}
```

### Password Requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character

## 📝 Usage Examples

### Frontend Integration

```typescript
import ApiService from '../services/api'

// Login
const login = async (email: string, password: string) => {
  try {
    const response = await ApiService.login(email, password, 'admin')
    return response
  } catch (error) {
    console.error('Login failed:', error)
    throw error
  }
}

// Get users with pagination
const getUsers = async (page = 1, limit = 10) => {
  try {
    const response = await ApiService.getUsers({ page, limit })
    return response
  } catch (error) {
    console.error('Failed to get users:', error)
    throw error
  }
}
```

### Error Handling

```typescript
import { handleApiError } from '../services/api'

try {
  const response = await ApiService.login(email, password, 'admin')
} catch (error) {
  const errorMessage = handleApiError(error)
  toast.error(errorMessage)
}
```

## 🔧 Development Setup

### Environment Variables
```env
# Backend API
VITE_API_URL=http://localhost:8000/api
VITE_ADMIN_API_URL=http://localhost:8000/api/admin
VITE_EMPLOYEE_API_URL=http://localhost:8000/api/employee

# App Configuration
VITE_APP_NAME=KSM Grup
VITE_APP_VERSION=1.0.0
```

### Testing API
```bash
# Test login endpoint
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ksmgrup.com","password":"password123"}'

# Test protected endpoint
curl -X GET http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

**Last Updated**: December 2024  
**Version**: 1.0.0
