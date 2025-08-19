import { Building2, User, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="landing-content">
        {/* Header */}
        <div className="landing-header">
          <div className="landing-logo">
            <Building2 size={40} />
          </div>
          <h1 className="landing-title">
            KSM Grup Portal
          </h1>
          <p className="landing-subtitle">
            Selamat datang di sistem manajemen KSM Grup. Pilih portal yang sesuai dengan peran Anda.
          </p>
        </div>

        {/* Portal Cards */}
        <div className="portal-grid">
          {/* Admin Portal */}
          <div className="portal-card">
            <div className="text-center">
              <div className="portal-icon admin">
                <Users size={32} />
              </div>
              <h2 className="portal-title">
                Admin Portal
              </h2>
              <p className="portal-description">
                Akses untuk administrator dan super admin. Kelola user, organisasi, dan sistem.
              </p>
              <div className="portal-features">
                <div className="portal-feature">
                  <div className="portal-feature-dot admin"></div>
                  Manajemen User & Role
                </div>
                <div className="portal-feature">
                  <div className="portal-feature-dot admin"></div>
                  Dashboard Analytics
                </div>
                <div className="portal-feature">
                  <div className="portal-feature-dot admin"></div>
                  Konfigurasi Sistem
                </div>
              </div>
              <a
                href="http://localhost:3000"
                className="portal-button admin"
              >
                Masuk ke Admin Portal
              </a>
            </div>
          </div>

          {/* Employee Portal */}
          <div className="portal-card">
            <div className="text-center">
              <div className="portal-icon employee">
                <User size={32} />
              </div>
              <h2 className="portal-title">
                Employee Portal
              </h2>
              <p className="portal-description">
                Akses untuk karyawan. Kelola tugas, absensi, dan informasi personal.
              </p>
              <div className="portal-features">
                <div className="portal-feature">
                  <div className="portal-feature-dot employee"></div>
                  Manajemen Tugas
                </div>
                <div className="portal-feature">
                  <div className="portal-feature-dot employee"></div>
                  Sistem Absensi
                </div>
                <div className="portal-feature">
                  <div className="portal-feature-dot employee"></div>
                  Profile & Laporan
                </div>
              </div>
              <Link
                to="/employee/login"
                className="portal-button employee"
              >
                Masuk ke Employee Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>© 2024 KSM Grup. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
