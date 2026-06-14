import { useState, useMemo } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import { colors } from '../../styles/theme'

/* ── Mock data ── */
const INITIAL_TICKETS = [
  {
    id: 1, client: 'Dr. Amit Sharma', type: 'doctor',
    subject: 'WhatsApp not sending',
    priority: 'high', status: 'open', date: '2025-06-10',
    msg: 'Messages are not going through since morning. All templates are failing.',
  },
  {
    id: 2, client: 'Excel Coaching', type: 'coaching',
    subject: 'Excel import failing',
    priority: 'medium', status: 'open', date: '2025-06-11',
    msg: 'When we upload file with 100+ rows, it gives error and stops.',
  },
  {
    id: 3, client: 'Glamour Salon', type: 'salon',
    subject: 'Billing query',
    priority: 'low', status: 'resolved', date: '2025-06-08',
    msg: 'How do we generate invoice for last month payments?',
  },
  {
    id: 4, client: 'PhysioFit Clinic', type: 'physio',
    subject: 'Login not working',
    priority: 'high', status: 'open', date: '2025-06-12',
    msg: 'Receptionist cannot login since yesterday. Password reset not working.',
  },
  {
    id: 5, client: 'Wellness Spa', type: 'spa',
    subject: 'Reminder not sending',
    priority: 'medium', status: 'in_progress', date: '2025-06-09',
    msg: 'Automatic reminders stopped sending 2 days ago. Manual also not working.',
  },
]

const STATUS_TABS = ['All', 'Open', 'In Progress', 'Resolved']

/* ── Inline badge for priority (not using shared Badge since colors differ) ── */
const PRIORITY_COLOR = { high: '#ff6b6b', medium: '#f5a623', low: '#4da6ff' }
const STATUS_COLOR   = { open: '#f5a623', in_progress: '#4da6ff', resolved: '#3ecf8e' }
const STATUS_LABEL   = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' }

function InlineBadge({ label, color }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 10px', borderRadius: '20px',
      fontSize: '11px', fontWeight: 600, textTransform: 'capitalize',
      background: color + '1a', color,
    }}>
      {label}
    </span>
  )
}

export default function Tickets() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS)
  const [activeTab, setActiveTab] = useState('All')
  const [toast, setToast] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)

  /* ── Counts ── */
  const openCount       = tickets.filter(t => t.status === 'open').length
  const inProgressCount = tickets.filter(t => t.status === 'in_progress').length
  const resolvedCount   = tickets.filter(t => t.status === 'resolved').length

  /* ── Tab → status key ── */
  const tabKey = (tab) => ({
    'All': null, 'Open': 'open',
    'In Progress': 'in_progress', 'Resolved': 'resolved',
  }[tab])

  /* ── Filtered list ── */
  const visible = useMemo(() => {
    const key = tabKey(activeTab)
    if (!key) return tickets
    return tickets.filter(t => t.status === key)
  }, [tickets, activeTab])

  /* ── Actions ── */
  const transition = (id, newStatus) =>
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t))

  const handleStart   = (id) => transition(id, 'in_progress')
  const handleReopen  = (id) => transition(id, 'open')
  const handleResolve = (id) => {
    transition(id, 'resolved')
    showToast('Ticket resolved ✓', '#3ecf8e')
  }

  const showToast = (msg, color) => {
    setToast({ msg, color })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <AdminLayout>

      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: colors.text }}>Support Tickets</h1>
          <p style={{ fontSize: '13px', color: colors.text2, marginTop: '3px' }}>
            All client queries in one place
          </p>
        </div>

        {/* Status filter tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {STATUS_TABS.map(tab => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '7px 16px', borderRadius: '20px',
                  fontSize: '12.5px', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.15s',
                  border: isActive ? 'none' : `1px solid ${colors.border}`,
                  background: isActive ? colors.purple : 'transparent',
                  color: isActive ? '#fff' : colors.text2,
                }}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Stats row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }}>
        {[
          { label: 'Open Tickets',    value: openCount,       color: colors.coral },
          { label: 'In Progress',     value: inProgressCount, color: colors.amber },
          { label: 'Resolved',        value: resolvedCount,   color: colors.green },
        ].map(card => (
          <div key={card.label} style={{
            background: colors.bg2, border: `1px solid ${colors.border}`,
            borderRadius: '10px', padding: '14px 18px',
          }}>
            <div style={{ fontSize: '20px', fontWeight: 700, color: card.color }}>{card.value}</div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '3px' }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* ── Ticket cards ── */}
      {visible.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          minHeight: '300px', color: colors.text3,
        }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎫</div>
          <p style={{ fontSize: '14px', fontWeight: 500, color: colors.text2 }}>No tickets found</p>
          <p style={{ fontSize: '12px', marginTop: '4px' }}>Try switching to a different tab</p>
        </div>
      ) : (
        <div>
          {visible.map(ticket => {
            const priColor = PRIORITY_COLOR[ticket.priority] ?? '#8892aa'
            const stsColor = STATUS_COLOR[ticket.status]   ?? '#8892aa'
            const stsLabel = STATUS_LABEL[ticket.status]   ?? ticket.status
            const isHovered = hoveredId === ticket.id

            return (
              <div
                key={ticket.id}
                onMouseEnter={() => setHoveredId(ticket.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  background: colors.bg2,
                  border: `1px solid ${isHovered ? colors.border2 : colors.border}`,
                  borderRadius: '12px', padding: '18px',
                  marginBottom: '10px',
                  transition: 'border-color 0.15s',
                }}
              >
                {/* Top row: subject + badges + action */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: colors.text }}>
                    {ticket.subject}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <InlineBadge label={ticket.priority} color={priColor} />
                    <InlineBadge label={stsLabel} color={stsColor} />
                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {ticket.status === 'open' && (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleStart(ticket.id)}>Start</Button>
                          <Button variant="success" size="sm" onClick={() => handleResolve(ticket.id)}>Resolve</Button>
                        </>
                      )}
                      {ticket.status === 'in_progress' && (
                        <Button variant="success" size="sm" onClick={() => handleResolve(ticket.id)}>Resolve</Button>
                      )}
                      {ticket.status === 'resolved' && (
                        <Button variant="ghost" size="sm" onClick={() => handleReopen(ticket.id)}>Reopen</Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Second row: client + type + date */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', flexWrap: 'wrap', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', color: colors.text2, fontWeight: 500 }}>{ticket.client}</span>
                    <Badge label={ticket.type} />
                  </div>
                  <span style={{ fontSize: '11px', color: colors.text3 }}>
                    {new Date(ticket.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>

                {/* Message row */}
                <p style={{
                  fontSize: '12px', color: colors.text2,
                  lineHeight: 1.6, marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: `1px solid ${colors.border}`,
                }}>
                  {ticket.msg}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '28px', right: '28px',
          background: '#111520', border: `1px solid ${toast.color}33`,
          borderRadius: '10px', padding: '13px 20px',
          color: toast.color, fontSize: '13px', fontWeight: 500,
          zIndex: 99, boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          {toast.msg}
        </div>
      )}

    </AdminLayout>
  )
}
