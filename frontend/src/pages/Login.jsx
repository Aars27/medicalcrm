import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Focus states for input styling
  const [emailFocused, setEmailFocused] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)

  const handleLogin = (e) => {
    e?.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)

    // Simulate server verification delay
    setTimeout(() => {
      if (email === 'admin@crm.com' && password === 'admin123') {
        localStorage.setItem('token', 'admin-token')
        localStorage.setItem('user', JSON.stringify({
          name: 'Super Admin',
          email: 'admin@crm.com',
          role: 'superadmin'
        }))
        setLoading(false)
        navigate('/dashboard')
      } else if (email === 'doctor@test.com' && password === 'test123') {
        localStorage.setItem('token', 'client-token')
        localStorage.setItem('user', JSON.stringify({
          name: 'Dr. Amit Sharma',
          email: 'doctor@test.com',
          role: 'client',
          businessName: 'Dr. Sharma Clinic',
          type: 'doctor'
        }))
        setLoading(false)
        navigate('/client/dashboard')
      } else {
        setError('Invalid email or password. Please try again.')
        setLoading(false)
      }
    }, 800)
  }

  const fillDemoCreds = (demoEmail, demoPassword) => {
    setEmail(demoEmail)
    setPassword(demoPassword)
    setError('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F8F9FC',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
      padding: '20px'
    }}>
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E2E8F0',
        borderRadius: '16px',
        padding: '40px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        width: 'min(420px, 90vw)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        
        {/* Top Header */}
        <div style={{ textAlign: 'center' }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 800,
            margin: 0,
            background: 'linear-gradient(135deg, #6366F1, #0D9488)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            AutoCRM
          </h1>
          <p style={{
            fontSize: '13px',
            color: '#64748B',
            marginTop: '4px',
            marginBottom: 0
          }}>
            Smart Automation Platform
          </p>
        </div>

        {/* Divider line below logo */}
        <div style={{
          height: '1px',
          background: '#E2E8F0',
          margin: '24px 0'
        }} />

        {/* Form Container */}
        <form onSubmit={handleLogin}>
          {/* Error Message Box */}
          {error && (
            <div style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: '8px',
              padding: '10px 14px',
              color: '#DC2626',
              fontSize: '13px',
              fontWeight: 500,
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}

          {/* Email input field */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: 600,
              color: '#374151',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Email
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '16px',
                pointerEvents: 'none',
                opacity: emailFocused ? 1 : 0.6
              }}>
                📧
              </span>
              <input
                id="login-email"
                type="email"
                placeholder="admin@crm.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                style={{
                  width: '100%',
                  background: '#F8F9FC',
                  border: '1.5px solid #E2E8F0',
                  borderColor: emailFocused ? '#6366F1' : '#E2E8F0',
                  boxShadow: emailFocused ? '0 0 0 3px #6366F120' : 'none',
                  borderRadius: '10px',
                  padding: '11px 14px 11px 40px',
                  color: '#0F172A',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'all 0.15s ease'
                }}
              />
            </div>
          </div>

          {/* Password input field */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: 600,
              color: '#374151',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '16px',
                pointerEvents: 'none',
                opacity: passwordFocused ? 1 : 0.6
              }}>
                🔒
              </span>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                style={{
                  width: '100%',
                  background: '#F8F9FC',
                  border: '1.5px solid #E2E8F0',
                  borderColor: passwordFocused ? '#6366F1' : '#E2E8F0',
                  boxShadow: passwordFocused ? '0 0 0 3px #6366F120' : 'none',
                  borderRadius: '10px',
                  padding: '11px 14px 11px 40px',
                  color: '#0F172A',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'all 0.15s ease'
                }}
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            id="login-submit"
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              background: '#6366F1',
              color: '#FFFFFF',
              padding: '12px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 600,
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.8 : 1,
              marginTop: '8px',
              transition: 'background 0.15s'
            }}
            onMouseEnter={e => {
              if (!loading) e.currentTarget.style.background = '#4F46E5'
            }}
            onMouseLeave={e => {
              if (!loading) e.currentTarget.style.background = '#6366F1'
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Divider and Quick Demo Section */}
        <div style={{
          height: '1px',
          background: '#E2E8F0',
          margin: '24px 0 16px 0',
          position: 'relative'
        }}>
          <span style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#FFFFFF',
            padding: '0 10px',
            fontSize: '11px',
            color: '#94A3B8',
            whiteSpace: 'nowrap'
          }}>
            Quick demo access
          </span>
        </div>

        {/* Demo login buttons row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px'
        }}>
          <button
            onClick={() => fillDemoCreds('admin@crm.com', 'admin123')}
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '12px',
              fontWeight: 500,
              color: '#374151',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#F8F9FC'
              e.currentTarget.style.borderColor = '#CBD5E1'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#FFFFFF'
              e.currentTarget.style.borderColor = '#E2E8F0'
            }}
          >
            Super Admin
          </button>

          <button
            onClick={() => fillDemoCreds('doctor@test.com', 'test123')}
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '12px',
              fontWeight: 500,
              color: '#374151',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#F8F9FC'
              e.currentTarget.style.borderColor = '#CBD5E1'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#FFFFFF'
              e.currentTarget.style.borderColor = '#E2E8F0'
            }}
          >
            Doctor (Client)
          </button>
        </div>

      </div>
    </div>
  )
}
