# KSM Grup - Business Process Automation System

Sistem otomatisasi proses bisnis yang terintegrasi dengan berbagai API eksternal untuk mengelola keuangan, tugas, dan absensi karyawan.

## 🚀 Fitur Utama

### 1. **Authentication & User Management**
- Multi-tenant architecture (setiap super admin memiliki data terpisah)
- Role-based access control (Super Admin, Admin, Manager, Karyawan)
- Separate login untuk Admin dan Karyawan
- User profile management

### 2. **Financial Management (Accurate Online Integration)**
- Sinkronisasi data keuangan
- Invoice management
- Expense tracking
- Financial reporting
- Budget planning

### 3. **Task & Project Management (Notion Integration)**
- Project creation and management
- Task assignment and tracking
- Team collaboration
- Progress monitoring
- Deadline management

### 4. **HR & Attendance (Talenta Mekari Integration)**
- Employee attendance tracking
- Leave management
- Payroll integration
- Performance evaluation
- Employee self-service portal

### 5. **AI Assistant (Gemini Integration)**
- Intelligent business insights
- Automated report generation
- Smart recommendations
- Process optimization suggestions

### 6. **Dashboard & Analytics**
- Real-time business metrics
- Custom dashboards
- Advanced reporting
- Data visualization

## 🏗️ Arsitektur Sistem

### Multi-Tenant Architecture
- Setiap Super Admin memiliki workspace terpisah
- Data isolation berdasarkan `tenant_id`
- Admin dan user yang dibuat oleh Super Admin berbagi workspace yang sama

### Microservice Monorepo Structure
```
backend/
├── services/
│   ├── auth-service/
│   ├── financial-service/
│   ├── task-service/
│   ├── hr-service/
│   └── ai-service/
├── shared/
├── gateway/
└── database/

frontend/
├── apps/
│   ├── admin-portal/
│   └── employee-portal/
├── shared/
└── components/
```

## 🛠️ Tech Stack

**Backend:**
- Python 3.11+
- FastAPI
- SQLAlchemy + Sequelize
- MySQL (Port: 3308)
- Redis (Caching)
- Celery (Background Tasks)

**Frontend:**
- React 18 + TypeScript
- Redux Toolkit
- Tailwind CSS + Bootstrap Colors
- SweetAlert2
- Axios

**External APIs:**
- Accurate Online API
- Notion API
- Talenta Mekari API
- Google Gemini API

## 📦 Installation

### Prerequisites
- Python 3.11+
- Node.js 18+
- MySQL 8.0+
- Redis

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup
```bash
cd frontend
npm install
```

### Database Setup
```bash
mysql -u root -p -P 3308
CREATE DATABASE ksm_grup;
```

## 🚀 Development

### Start Backend Services
```bash
cd backend
python main.py
```

### Start Frontend
```bash
cd frontend
npm run dev
```

## 📝 API Documentation

API documentation akan tersedia di:
- Admin API: `http://localhost:8000/admin/docs`
- Employee API: `http://localhost:8000/employee/docs`

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🔧 Configuration

Copy `.env.example` to `.env` dan sesuaikan konfigurasi:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3308/ksm_grup

# External APIs
ACCURATE_API_KEY=your_accurate_api_key
NOTION_API_KEY=your_notion_api_key
TALENTA_API_KEY=your_talenta_api_key
GEMINI_API_KEY=your_gemini_api_key

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET_KEY=your_secret_key
```

## 📋 Task List

Lihat [TASKS.md](./TASKS.md) untuk daftar lengkap task yang akan dikerjakan.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

This project is licensed under the MIT License.
