import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const NAV = [
  { section: 'MAIN' },
  { id: 'dashboard', icon: '⬡', label: 'Dashboard', path: '/dashboard' },
  { id: 'clients',   icon: '👥', label: 'Clients',   path: '/clients' },
  { id: 'tickets',   icon: '🎫', label: 'Tickets',   path: '/tickets' },
  { section: 'MANAGE' },
  { id: 'billing',   icon: '💳', label: 'Billing',   path: '/billing' },
  { id: 'reports',   icon: '📊', label: 'Reports',   path: '/reports' },
  { id: 'broadcast', icon: '📢', label: 'Broadcast', path: '/broadcast' },
  { section: 'SYSTEM' },
  { id: 'settings',  icon: '⚙',  label: 'Settings',  path: '/settings' },
]

export default function AdminLayout({ children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [hovered, setHovered] = useState(null)

  const rawUser = localStorage.getItem('user')
  const user = rawUser ? JSON.parse(rawUser) : { name: 'Super Admin', email: 'admin@crm.com' }

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0d14' }}>

      {/* ── SIDEBAR ── */}
      <aside style={{
        position: 'fixed', top: 0, left: 0,
        width: '210px', height: '100vh',
        background: '#111520',
        borderRight: '1px solid #222d45',
        display: 'flex', flexDirection: 'column',
        zIndex: 100,
      }}>

        {/* Logo */}
        <div style={{ padding: '16px', borderBottom: '1px solid #222d45' }}>
          <div style={{
            fontSize: '17px', fontWeight: 700,
            background: 'linear-gradient(135deg, #7b6ef6, #00c9a7)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            AutoCRM
          </div>
          <div style={{
            fontSize: '10px', color: '#7b6ef6',
            letterSpacing: '1px', textTransform: 'uppercase', marginTop: '2px',
          }}>
            Super Admin
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', paddingTop: '4px' }}>
          {NAV.map((item, i) => {
            if (item.section) {
              return (
                <div key={`s-${i}`} style={{
                  fontSize: '10px', color: '#50597a',
                  textTransform: 'uppercase', letterSpacing: '1px',
                  padding: '12px 16px 4px',
                }}>
                  {item.section}
                </div>
              )
            }
            const active  = pathname.startsWith(item.path)
            const isHover = hovered === item.id
            return (
              <div
                key={item.id}
                onClick={() => navigate(item.path)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 16px',
                  fontSize: '13px',
                  color:   active || isHover ? '#e4e8f4' : '#8892aa',
                  background: active || isHover ? '#171d2e' : 'transparent',
                  borderLeft: `2px solid ${active ? '#7b6ef6' : 'transparent'}`,
                  cursor: 'pointer',
                  transition: 'all 0.12s',
                  userSelect: 'none',
                }}
              >
                <span style={{ fontSize: '14px' }}>{item.icon}</span>
                {item.label}
              </div>
            )
          })}
        </nav>

        {/* User footer */}
        <div style={{ borderTop: '1px solid #222d45', padding: '12px 16px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#e4e8f4' }}>{user.name}</div>
          <div style={{ fontSize: '10px', color: '#50597a', marginBottom: '8px' }}>{user.email}</div>
          <button
            onClick={handleLogout}
            style={{
              width: '100%', padding: '7px',
              border: '1px solid #222d45', borderRadius: '8px',
              background: 'transparent', color: '#50597a',
              fontSize: '12px', cursor: 'pointer',
            }}
          >
            ← Sign out
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main style={{
        marginLeft: '210px', flex: 1,
        padding: '28px 24px',
        background: '#0a0d14',
        minHeight: '100vh',
      }}>
        {children}
      </main>
    </div>
  )
}
