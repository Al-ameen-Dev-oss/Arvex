
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi'
import { supabase } from '../../lib/supabase'
import '../styles/AdminLogin.css'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

      if (loginError) throw loginError

      const { data: admin, error: adminError } = await supabase
        .from('admin_users')
        .select('id')
        .eq('id', data.user.id)
        .maybeSingle()

      if (adminError || !admin) {
        await supabase.auth.signOut()
        throw new Error('Access denied. This account is not an authorized admin.')
      }

      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    setError('')
    setMessage('')

    if (!email.trim()) {
      setError('Enter your email address first to reset your password.')
      return
    }

    setLoading(true)

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/admin/login`,
        }
      )

      if (error) throw error

      setMessage('Password reset instructions have been sent to your email.')
    } catch (err) {
      setError(err.message || 'Unable to send reset instructions.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-brand">
          <div className="admin-brand-logo">N</div>
          <h1>ARVEX</h1>
          <span>ADMINISTRATION PORTAL</span>
        </div>

        <div className="admin-login-heading">
          <h2>Welcome back</h2>
          <p>Sign in to access your administration dashboard.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="admin-form-group">
            <label htmlFor="admin-email">Email address</label>

            <div className="admin-input-wrapper">
              <FiMail className="admin-input-icon" />
              <input
                id="admin-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label htmlFor="admin-password">Password</label>

            <div className="admin-input-wrapper">
              <FiLock className="admin-input-icon" />

              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="admin-login-options">
            <label className="admin-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              className="admin-forgot"
              onClick={handleForgotPassword}
              disabled={loading}
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <div className="admin-login-error">{error}</div>
          )}

          {message && (
            <div className="admin-login-success">{message}</div>
          )}

          <button
            type="submit"
            className="admin-signin-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in to dashboard'}
          </button>

        </form>

        <div className="admin-login-footer">
          <Link to="/">← Back to website</Link>
          <p>© {new Date().getFullYear()} ARVEX. All rights reserved.</p>
        </div>

      </div>
    </div>
  )
}

export default AdminLogin
