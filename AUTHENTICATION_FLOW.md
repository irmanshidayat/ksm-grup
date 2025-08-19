# Authentication Flow Documentation

## 🔐 Authentication Architecture

### Multi-Tenant Authentication System
Sistem ini menggunakan arsitektur multi-tenant di mana setiap Super Admin memiliki workspace terpisah dengan data yang terisolasi.

## 🚪 Login Routes

### Admin Portal
```
URL: /admin/login
Access: Super Admin, Admin, Manager
Features:
- Full dashboard access
- User management
- System configuration
- Analytics and reports
```

### Employee Portal
```
URL: /employee/login
Access: Employee, Manager
Features:
- Personal dashboard
- Task management
- Attendance tracking
- Leave requests
```

## 📋 User Registration Flow

### 1. Super Admin Registration (Self Registration)
```mermaid
graph TD
    A[Visit /admin/register] --> B[Fill Registration Form]
    B --> C[Email Validation]
    C --> D[Create New Tenant]
    D --> E[Create Super Admin User]
    E --> F[Send Verification Email]
    F --> G[Email Verification]
    G --> H[Account Activated]
    H --> I[Login to Admin Portal]
```

**Form Fields:**
- Organization Name
- Super Admin Email
- Password
- Confirm Password
- Organization Details (Address, Phone, etc.)
- Subdomain (auto-generated or custom)

### 2. Admin/Manager Registration (By Super Admin)
```mermaid
graph TD
    A[Super Admin Login] --> B[Navigate to User Management]
    B --> C[Click Add New User]
    C --> D[Fill User Form]
    D --> E[Select Role: Admin/Manager]
    E --> F[Send Invitation Email]
    F --> G[User Clicks Invitation Link]
    G --> H[Set Password]
    H --> I[Account Activated]
    I --> J[Login to Admin Portal]
```

### 3. Employee Registration (By Admin/Manager)
```mermaid
graph TD
    A[Admin/Manager Login] --> B[Navigate to Employee Management]
    B --> C[Click Add New Employee]
    C --> D[Fill Employee Form]
    D --> E[Create Employee Profile]
    E --> F[Send Welcome Email]
    F --> G[Employee Sets Password]
    G --> H[Account Activated]
    H --> I[Login to Employee Portal]
```

## 🔑 Login Flow

### Admin/Manager Login
```mermaid
graph TD
    A[Visit /admin/login] --> B[Enter Email & Password]
    B --> C[Validate Credentials]
    C --> D{Valid?}
    D -->|Yes| E[Check Role Level ≥ 50]
    D -->|No| F[Show Error Message]
    E --> G{Authorized?}
    G -->|Yes| H[Generate JWT Token]
    G -->|No| I[Access Denied]
    H --> J[Create Session]
    J --> K[Redirect to Admin Dashboard]
    F --> B
    I --> B
```

### Employee Login
```mermaid
graph TD
    A[Visit /employee/login] --> B[Enter Email & Password]
    B --> C[Validate Credentials]
    C --> D{Valid?}
    D -->|Yes| E[Generate JWT Token]
    D -->|No| F[Show Error Message]
    E --> G[Create Session]
    G --> H[Redirect to Employee Dashboard]
    F --> B
```

## 🛡️ Security Features

### Password Requirements
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character

### Account Security
- Maximum 5 login attempts
- Account lockout for 15 minutes after failed attempts
- Password hashing using bcrypt (12 rounds)
- JWT token expiration (30 minutes)
- Refresh token (7 days)

### Session Management
- Single session per user (optional)
- Session tracking with IP and User-Agent
- Automatic logout on inactivity
- Secure session storage

## 🔄 Password Reset Flow

### 1. Request Password Reset
```mermaid
graph TD
    A[Click Forgot Password] --> B[Enter Email]
    B --> C[Validate Email Exists]
    C --> D{Found?}
    D -->|Yes| E[Generate Reset Token]
    D -->|No| F[Show Generic Message]
    E --> G[Send Reset Email]
    G --> H[User Clicks Reset Link]
    H --> I[Validate Token]
    I --> J{Valid?}
    J -->|Yes| K[Show New Password Form]
    J -->|No| L[Show Error Message]
    K --> M[Set New Password]
    M --> N[Password Updated]
    N --> O[Redirect to Login]
```

## 📊 Role-Based Access Control (RBAC)

### Role Hierarchy
```
Super Admin (Level 100)
├── Full system access
├── Tenant management
├── User management
├── System configuration
└── All features access

Admin (Level 80)
├── User management (within tenant)
├── System configuration (limited)
├── Financial management
├── Project management
└── HR management

Manager (Level 50)
├── Team management
├── Project oversight
├── Task assignment
├── Attendance review
└── Report access

Employee (Level 0)
├── Personal dashboard
├── Task management
├── Time tracking
├── Leave requests
└── Profile management
```

### Permission System
```json
{
  "permissions": {
    "users": {
      "create": ["super_admin", "admin"],
      "read": ["super_admin", "admin", "manager"],
      "update": ["super_admin", "admin", "manager"],
      "delete": ["super_admin", "admin"]
    },
    "financial": {
      "create": ["super_admin", "admin", "manager"],
      "read": ["super_admin", "admin", "manager"],
      "update": ["super_admin", "admin", "manager"],
      "delete": ["super_admin", "admin"]
    },
    "projects": {
      "create": ["super_admin", "admin", "manager"],
      "read": ["super_admin", "admin", "manager", "employee"],
      "update": ["super_admin", "admin", "manager"],
      "delete": ["super_admin", "admin", "manager"]
    },
    "attendance": {
      "create": ["super_admin", "admin", "manager", "employee"],
      "read": ["super_admin", "admin", "manager", "employee"],
      "update": ["super_admin", "admin", "manager"],
      "delete": ["super_admin", "admin"]
    }
  }
}
```

## 🔐 API Authentication

### JWT Token Structure
```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "user_id": "uuid",
    "tenant_id": "uuid",
    "email": "user@example.com",
    "role": "admin",
    "role_level": 80,
    "permissions": ["users.read", "financial.create"],
    "exp": 1234567890,
    "iat": 1234567890
  }
}
```

### API Endpoints

#### Admin API Routes
```
POST /admin/api/auth/login
POST /admin/api/auth/logout
POST /admin/api/auth/refresh
GET  /admin/api/auth/me
POST /admin/api/auth/change-password
```

#### Employee API Routes
```
POST /employee/api/auth/login
POST /employee/api/auth/logout
POST /employee/api/auth/refresh
GET  /employee/api/auth/me
POST /employee/api/auth/change-password
```

## 🌐 Frontend Authentication

### Route Protection
```typescript
// Admin Routes
const AdminProtectedRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />;
  }
  
  if (user.role_level < 50) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
};

// Employee Routes
const EmployeeProtectedRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/employee/login" />;
  }
  
  return children;
};
```

### Redux Authentication State
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

## 📱 Multi-Device Support

### Session Management
- Users can be logged in on multiple devices
- Each device has its own session token
- Admin can view and revoke sessions
- Automatic cleanup of expired sessions

### Device Tracking
```json
{
  "session": {
    "id": "session_uuid",
    "user_id": "user_uuid",
    "device_info": {
      "type": "desktop",
      "os": "Windows 10",
      "browser": "Chrome 91.0"
    },
    "ip_address": "192.168.1.100",
    "last_activity": "2023-12-01T10:30:00Z",
    "expires_at": "2023-12-08T10:30:00Z"
  }
}
```

## 🚨 Security Monitoring

### Audit Logging
- All login attempts (successful/failed)
- Password changes
- Role modifications
- Sensitive data access
- Administrative actions

### Suspicious Activity Detection
- Multiple failed login attempts
- Login from new locations
- Unusual access patterns
- Privilege escalation attempts

### Alert System
- Email notifications for security events
- Dashboard alerts for administrators
- Automatic account lockout
- Security incident reporting
