import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const registerSchema = yup.object({
  first_name: yup
    .string()
    .min(2, 'Nama depan minimal 2 karakter')
    .required('Nama depan wajib diisi'),
  last_name: yup
    .string()
    .min(2, 'Nama belakang minimal 2 karakter')
    .required('Nama belakang wajib diisi'),
  email: yup
    .string()
    .email('Email harus valid')
    .required('Email wajib diisi'),
  phone: yup
    .string()
    .matches(/^[0-9+\-\s()]+$/, 'Nomor telepon harus valid')
    .required('Nomor telepon wajib diisi'),
  password: yup
    .string()
    .min(8, 'Password minimal 8 karakter')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password harus mengandung huruf besar, huruf kecil, dan angka')
    .required('Password wajib diisi'),
  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'Password tidak cocok')
    .required('Konfirmasi password wajib diisi'),
  organization_name: yup
    .string()
    .min(3, 'Nama organisasi minimal 3 karakter')
    .required('Nama organisasi wajib diisi'),
}).required()

type RegisterFormData = yup.InferType<typeof registerSchema>

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const response = await fetch(`${(import.meta as any).env.VITE_API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
          phone: data.phone,
          password: data.password,
          organization_name: data.organization_name,
          role_level: 100, // Super Admin
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Registrasi gagal')
      }

      const result = await response.json()
      
      toast.success('Registrasi berhasil! Silakan login.')
      navigate('/admin/login')
    } catch (error: any) {
      const errorMessage = error.message || 'Terjadi kesalahan saat registrasi'
      toast.error(errorMessage)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <Building2 size={32} />
          </div>
          <h2 className="auth-title">
            Daftar Super Admin
          </h2>
          <p className="auth-subtitle">
            Buat akun Super Admin untuk KSM Grup
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label htmlFor="first_name" className="form-label">
                Nama Depan
              </label>
              <div className="input-wrapper">
                <User className="input-icon" size={20} />
                <input
                  {...register('first_name')}
                  type="text"
                  id="first_name"
                  className={`form-input ${errors.first_name ? 'error' : ''}`}
                  placeholder="Nama depan"
                  disabled={isSubmitting}
                />
              </div>
              {errors.first_name && (
                <p className="form-error">{errors.first_name.message}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="last_name" className="form-label">
                Nama Belakang
              </label>
              <input
                {...register('last_name')}
                type="text"
                id="last_name"
                className={`form-input ${errors.last_name ? 'error' : ''}`}
                placeholder="Nama belakang"
                disabled={isSubmitting}
              />
              {errors.last_name && (
                <p className="form-error">{errors.last_name.message}</p>
              )}
            </div>
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input
                {...register('email')}
                type="email"
                id="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Masukkan email Anda"
                disabled={isSubmitting}
              />
            </div>
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Nomor Telepon
            </label>
            <div className="input-wrapper">
              <Phone className="input-icon" size={20} />
              <input
                {...register('phone')}
                type="tel"
                id="phone"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="08123456789"
                disabled={isSubmitting}
              />
            </div>
            {errors.phone && (
              <p className="form-error">{errors.phone.message}</p>
            )}
          </div>

          {/* Organization Name Field */}
          <div className="form-group">
            <label htmlFor="organization_name" className="form-label">
              Nama Organisasi
            </label>
            <div className="input-wrapper">
              <Building2 className="input-icon" size={20} />
              <input
                {...register('organization_name')}
                type="text"
                id="organization_name"
                className={`form-input ${errors.organization_name ? 'error' : ''}`}
                placeholder="Nama perusahaan/organisasi"
                disabled={isSubmitting}
              />
            </div>
            {errors.organization_name && (
              <p className="form-error">{errors.organization_name.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                id="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Minimal 8 karakter"
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="input-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="form-error">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="form-group">
            <label htmlFor="confirm_password" className="form-label">
              Konfirmasi Password
            </label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                {...register('confirm_password')}
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirm_password"
                className={`form-input ${errors.confirm_password ? 'error' : ''}`}
                placeholder="Ulangi password"
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="input-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
            {errors.confirm_password && (
              <p className="form-error">{errors.confirm_password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full"
          >
            {isSubmitting ? (
              <div className="spinner"></div>
            ) : (
              'Daftar'
            )}
          </button>

          {/* Links */}
          <div className="auth-links">
            <p>
              Sudah punya akun?{' '}
              <Link to="/admin/login">
                Masuk di sini
              </Link>
            </p>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2024 KSM Grup. All rights reserved.</p>
      </div>
    </div>
  )
}

export default RegisterPage
