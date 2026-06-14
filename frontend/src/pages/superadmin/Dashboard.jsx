import AdminLayout from '../../components/layout/AdminLayout'
import StatCard    from '../../components/shared/StatCard'
import Badge       from '../../components/shared/Badge'
import Button      from '../../components/shared/Button'
import { colors }  from '../../styles/theme'

/* ── Mock data ── */
const CLIENTS = [
  { name: 'Serenity Spa',       type: 'spa',      plan: 'pro',     status: 'active' },
  { name: 'FitZone Gym',        type: 'gym',       plan: 'basic',   status: 'active' },
  { name: 'Dr. Priya Dental',   type: 'dental',    plan: 'premium', status: 'trial' },
  { name: 'Glow Salon',         type: 'salon',     plan: 'pro',     status: 'active' },
  { name: 'ActiveLife Coaching',type: 'coaching',  plan: 'basic',   status: 'disabled' },
]

const TICKETS = [
  { title: 'WhatsApp not sending',     priority: 'due',     msg: 'Messages stuck in queue since morning.' },
  { title: 'Invoice not generated',    priority: 'pending',  msg: 'Client says payment link broken.' },
  { title: 'Login issue – FitZone',    priority: 'active',   msg: 'User locked out after password reset.' },
  { title: 'Report export failing',    priority: 'pending',  msg: 'CSV download throws 500 error.' },
]

const STATS = [
  { icon: '👥', label: 'Total Clients',       value: '24',      sub: '↑ 4 this month',     subColor: '#3ecf8e', accentColor: '#7b6ef6' },
  { icon: '✅', label: 'Active Clients',       value: '21',      sub: '3 on trial',          subColor: '#8892aa', accentColor: '#3ecf8e' },
  { icon: '💬', label: 'Messages Today',       value: '1,842',   sub: 'WA + Email',          subColor: '#00c9a7', accentColor: '#00c9a7' },
  { icon: '💰', label: 'Revenue This Month',   value: '₹52,400', sub: '2 payments due',      subColor: '#f5a623', accentColor: '#f5a623' },
]

/* ── Component ── */
export default function Dashboard() {
  const rawUser = localStorage.getItem('user')
  const user = rawUser ? JSON.parse(rawUser) : { name: 'Admin' }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <AdminLayout>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: colors.text }}>
            {greeting}, {user.name} 👋
          </h1>
          <p style={{ fontSize: '13px', color: colors.text2, marginTop: '4px' }}>
            Here's what's happening across your clients today.
          </p>
        </div>
        <Button variant="primary" size="md">+ New Client</Button>
      </div>

      {/* Stat cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        marginBottom: '28px',
      }}>
        {STATS.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* 2-column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

        {/* Recent Clients */}
        <div style={{
          background: colors.bg2,
          border: `1px solid ${colors.border}`,
          borderRadius: '14px',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '16px 18px', borderBottom: `1px solid ${colors.border}` }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>Recent Clients</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Name', 'Type', 'Plan', 'Status'].map(h => (
                  <th key={h} style={{
                    padding: '10px 18px', textAlign: 'left',
                    fontSize: '10px', color: colors.text3,
                    textTransform: 'uppercase', letterSpacing: '0.6px',
                    fontWeight: 500,
                    borderBottom: `1px solid ${colors.border}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CLIENTS.map((c, i) => (
                <tr key={i} style={{ borderBottom: i < CLIENTS.length - 1 ? `1px solid ${colors.border}` : 'none' }}>
                  <td style={{ padding: '11px 18px', fontSize: '13px', color: colors.text, fontWeight: 500 }}>{c.name}</td>
                  <td style={{ padding: '11px 18px' }}><Badge label={c.type} /></td>
                  <td style={{ padding: '11px 18px' }}><Badge label={c.plan} /></td>
                  <td style={{ padding: '11px 18px' }}><Badge label={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Open Tickets */}
        <div style={{
          background: colors.bg2,
          border: `1px solid ${colors.border}`,
          borderRadius: '14px',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '16px 18px', borderBottom: `1px solid ${colors.border}` }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>Open Tickets</span>
          </div>
          <div>
            {TICKETS.map((t, i) => (
              <div key={i} style={{
                padding: '13px 18px',
                borderBottom: i < TICKETS.length - 1 ? `1px solid ${colors.border}` : 'none',
                display: 'flex', flexDirection: 'column', gap: '5px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: colors.text }}>{t.title}</span>
                  <Badge label={t.priority} />
                </div>
                <span style={{ fontSize: '11px', color: colors.text2 }}>{t.msg}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  )
}
