import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Eye, EyeOff, Mail, Lock, Building2 } from 'lucide-react'
import { useAuth } from '@shared/hooks/useAuth'
import toast from 'react-hot-toast'

const loginSchema = yup.object({
  email: yup
    .string()
    .email('Email harus valid')
    .required('Email wajib diisi'),
  password: yup
    .string()
    .min(6, 'Password minimal 6 karakter')
    .required('Password wajib diisi'),
}).required()

type LoginFormData = yup.InferType<typeof loginSchema>

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const { login, state, clearError } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      clearError()
      await login(data.email, data.password, 'admin')
      toast.success('Login berhasil!')
      navigate('/admin/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Login gagal')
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
            Admin Portal
          </h2>
          <p className="auth-subtitle">
            Masuk ke dashboard admin KSM Grup
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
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
                placeholder="Masukkan password Anda"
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

          {/* Error Message */}
          {state.error && (
            <div className="alert alert-error">
              <p>{state.error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full"
          >
            {isSubmitting ? (
              <div className="spinner"></div>
            ) : (
              'Masuk'
            )}
          </button>

          {/* Links */}
          <div className="auth-links">
            <p>
              Belum punya akun?{' '}
              <Link to="/admin/register">
                Daftar di sini
              </Link>
            </p>
            <p style={{ marginTop: '0.5rem' }}>
              <Link to="/admin/forgot-password">
                Lupa password?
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

export default LoginPage
