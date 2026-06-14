import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function ClientLayout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Get logged-in user or fall back to defaults
  const rawUser = localStorage.getItem('user')
  const user = rawUser ? JSON.parse(rawUser) : {
    name: 'Dr. Amit Sharma',
    businessName: 'Dr. Sharma Clinic',
    email: 'doctor@test.com',
    role: 'client'
  }

  const businessName = user.businessName || 'My Clinic'
  const firstLetter = businessName.charAt(0).toUpperCase()

  // Track hover state for items and logout
  const [hoveredItem, setHoveredItem] = useState(null)
  const [logoutHovered, setLogoutHovered] = useState(false)

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const menu = [
    {
      section: "MAIN",
      items: [
        { icon: "⬡", label: "Dashboard", path: "/client/dashboard" },
        { icon: "👤", label: "Patients", path: "/client/patients" },
        { icon: "📅", label: "Appointments", path: "/client/appointments" }
      ]
    },
    {
      section: "COMMUNICATE",
      items: [
        { icon: "💬", label: "Messages", path: "/client/messages" },
        { icon: "📢", label: "Broadcast", path: "/client/broadcast" }
      ]
    },
    {
      section: "ACCOUNT",
      items: [
        { icon: "⚙", label: "Settings", path: "/client/settings" },
        { icon: "🎫", label: "Support", path: "/client/support" }
      ]
    }
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8F9FC' }}>
      
      {/* ── SIDEBAR ── */}
      <aside style={{
        position: 'fixed', top: 0, left: 0,
        width: '220px', height: '100vh',
        background: '#FFFFFF',
        borderRight: '1.5px solid #E2E8F0',
        display: 'flex', flexDirection: 'column',
        zIndex: 100,
        fontFamily: "'Inter', sans-serif"
      }}>
        
        {/* LOGO SECTION */}
        <div style={{ padding: '20px', borderBottom: '1.5px solid #E2E8F0' }}>
          <div style={{
            fontSize: '20px', fontWeight: 800,
            background: 'linear-gradient(135deg, #6366F1, #0D9488)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            AutoCRM
          </div>
          <div style={{
            fontSize: '11px', color: '#6366F1',
            fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.8px', marginTop: '3px'
          }}>
            {businessName}
          </div>
        </div>

        {/* NAV ITEMS */}
        <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
          {menu.map((sec, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <div style={{
                fontSize: '10px', color: '#94A3B8',
                textTransform: 'uppercase', letterSpacing: '1px',
                fontWeight: 600, padding: '10px 12px 4px'
              }}>
                {sec.section}
              </div>
              
              {sec.items.map((item) => {
                const isActive = location.pathname === item.path
                const isHovered = hoveredItem === item.path
                
                return (
                  <div
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    onMouseEnter={() => setHoveredItem(item.path)}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '9px 12px', borderRadius: '8px',
                      fontSize: '13px', cursor: 'pointer',
                      marginBottom: '2px', transition: 'all 0.15s',
                      background: isActive ? '#EEF2FF' : (isHovered ? '#F8F9FC' : 'transparent'),
                      color: isActive ? '#6366F1' : (isHovered ? '#0F172A' : '#64748B'),
                      fontWeight: isActive ? 600 : 500
                    }}
                  >
                    <span style={{ fontSize: '15px' }}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                )
              })}
            </div>
          ))}
        </nav>

        {/* BOTTOM SECTION */}
        <div style={{
          borderTop: '1.5px solid #E2E8F0',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          background: '#FFFFFF'
        }}>
          
          {/* Avatar and info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: '#EEF2FF', color: '#6366F1',
              fontSize: '14px', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'inset 0 0 2px rgba(99,102,241,0.2)'
            }}>
              {firstLetter}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <span style={{
                fontSize: '12px', fontWeight: 600, color: '#0F172A',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
              }}>
                {user.name}
              </span>
              <span style={{
                fontSize: '10px', color: '#94A3B8',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
              }}>
                {user.email}
              </span>
            </div>
          </div>

          {/* Sign out */}
          <button
            onClick={handleLogout}
            onMouseEnter={() => setLogoutHovered(true)}
            onMouseLeave={() => setLogoutHovered(false)}
            style={{
              width: '100%', padding: '7px',
              border: `1px solid ${logoutHovered ? '#DC2626' : '#E2E8F0'}`,
              borderRadius: '8px', background: 'transparent',
              color: logoutHovered ? '#DC2626' : '#94A3B8',
              fontSize: '12px', cursor: 'pointer',
              fontWeight: 500, transition: 'all 0.15s ease',
              outline: 'none'
            }}
          >
            ← Sign out
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main style={{
        marginLeft: '220px',
        padding: '28px 24px',
        background: '#F8F9FC',
        minHeight: '100vh',
        flex: 1,
        boxSizing: 'border-box'
      }}>
        {children}
      </main>

    </div>
  )
}
