import { useState, useMemo } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'

const INITIAL_TICKETS = [
  {
    id: 1,
    subject: "Reminder not working",
    status: "open",
    priority: "high",
    date: "12 Jun 2025",
    msg: "Auto reminders stopped 2 days ago.",
    adminReply: "We are investigating this issue."
  },
  {
    id: 2,
    subject: "How to import Excel",
    status: "resolved",
    priority: "low",
    date: "5 Jun 2025",
    msg: "Need help with Excel import format.",
    adminReply: "Please download our template from Settings > Import."
  }
]

const COMMON_ISSUES = [
  { icon: "📱", title: "WhatsApp not sending", desc: "Messages not going through" },
  { icon: "📊", title: "Excel import help", desc: "How to format your file" },
  { icon: "👤", title: "Adding patients", desc: "Step by step guide" },
  { icon: "💳", title: "Billing question", desc: "Plans and payments" }
]

function PriorityBadge({ priority }) {
  const map = {
    high:   { bg: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' },
    medium: { bg: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
    low:    { bg: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE' }
  }
  const s = map[priority] ?? map.low
  return (
    <span style={{
      fontSize: '10px', fontWeight: 600, padding: '2px 8px', borderRadius: '4px',
      background: s.bg, color: s.color, border: s.border, textTransform: 'capitalize'
    }}>
      {priority}
    </span>
  )
}

function StatusBadge({ status }) {
  const map = {
    open:     { bg: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
    resolved: { bg: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' }
  }
  const s = map[status] ?? map.open
  return (
    <span style={{
      fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '12px',
      background: s.bg, color: s.color, border: s.border, textTransform: 'capitalize'
    }}>
      {status}
    </span>
  )
}

const inputStyle = (focused) => ({
  width: '100%', boxSizing: 'border-box',
  background: focused ? '#FFFFFF' : '#F8F9FC',
  border: `1.5px solid ${focused ? '#6366F1' : '#E2E8F0'}`,
  boxShadow: focused ? '0 0 0 3px #6366F115' : 'none',
  borderRadius: '8px', padding: '10px 12px',
  color: '#0F172A', fontSize: '13px', outline: 'none',
  transition: 'all 0.15s', fontFamily: 'inherit'
})

export default function Support() {
  const [subject, setSubject]   = useState('')
  const [priority, setPriority] = useState('medium') // 'low', 'medium', 'high'
  const [message, setMessage]   = useState('')
  const [tickets, setTickets]   = useState(INITIAL_TICKETS)
  const [filter, setFilter]     = useState('All') // 'All', 'Open', 'Resolved'
  const [focusedField, setFocused] = useState(null)
  
  const [toast, setToast] = useState({ msg: '', visible: false })

  const showToast = (msg) => {
    setToast({ msg, visible: true })
    setTimeout(() => setToast(p => ({ ...p, visible: false })), 3000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) {
      alert('Please fill out all required fields')
      return
    }

    const newTicket = {
      id: Date.now(),
      subject: subject,
      status: "open",
      priority: priority,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      msg: message,
      adminReply: ""
    }

    setTickets(prev => [newTicket, ...prev])
    setSubject('')
    setPriority('medium')
    setMessage('')
    showToast("✓ Ticket submitted! We'll respond within 24 hours")
  }

  // Filtered Tickets
  const filteredTickets = useMemo(() => {
    if (filter === 'All') return tickets
    if (filter === 'Open') return tickets.filter(t => t.status === 'open')
    if (filter === 'Resolved') return tickets.filter(t => t.status === 'resolved')
    return tickets
  }, [tickets, filter])

  const priorityStyles = {
    low: {
      active:   { bg: '#EFF6FF', color: '#2563EB', border: '1.5px solid #2563EB' },
      inactive: { bg: '#FFFFFF', color: '#2563EB', border: '1.5px solid #BFDBFE' }
    },
    medium: {
      active:   { bg: '#FFFBEB', color: '#D97706', border: '1.5px solid #D97706' },
      inactive: { bg: '#FFFFFF', color: '#D97706', border: '1.5px solid #FDE68A' }
    },
    high: {
      active:   { bg: '#FEF2F2', color: '#DC2626', border: '1.5px solid #DC2626' },
      inactive: { bg: '#FFFFFF', color: '#DC2626', border: '1.5px solid #FECACA' }
    }
  }

  return (
    <ClientLayout>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Support</h1>
        <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
          Get help when you need it
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '20px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN: Raise a Ticket & Common Issues */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Raise a Ticket Form */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '24px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              Raise a Ticket
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Subject */}
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Subject *
                </label>
                <input
                  type="text"
                  placeholder="Briefly describe your issue..."
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  onFocus={() => setFocused('sub')} onBlur={() => setFocused(null)}
                  style={inputStyle(focusedField === 'sub')}
                />
              </div>

              {/* Priority */}
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                  Priority
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {['low', 'medium', 'high'].map(p => {
                    const isSelected = priority === p
                    const styling = priorityStyles[p]
                    const styleToUse = isSelected ? styling.active : styling.inactive
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        style={{
                          padding: '8px', borderRadius: '8px', fontSize: '12px',
                          fontWeight: 600, cursor: 'pointer', outline: 'none',
                          textAlign: 'center', transition: 'all 0.15s',
                          background: styleToUse.bg, color: styleToUse.color, border: styleToUse.border
                        }}
                      >
                        {p}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Message *
                </label>
                <textarea
                  rows={5}
                  placeholder="Describe the issue in detail..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onFocus={() => setFocused('msg')} onBlur={() => setFocused(null)}
                  style={{ ...inputStyle(focusedField === 'msg'), resize: 'vertical' }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={{
                  background: '#6366F1', color: '#FFFFFF', border: 'none',
                  borderRadius: '8px', padding: '11px', fontSize: '13px', fontWeight: 600,
                  cursor: 'pointer', transition: 'background 0.15s', marginTop: '4px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >
                Submit Ticket
              </button>
            </form>
          </div>

          {/* Common Issues Section */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
              Common Issues
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {COMMON_ISSUES.map((issue, idx) => (
                <div
                  key={idx}
                  onClick={() => showToast(`Opening article: "${issue.title}"`)}
                  style={{
                    background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                    borderRadius: '8px', padding: '12px 14px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.15s'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#6366F1'
                    e.currentTarget.style.background = '#EEF2FF'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#E2E8F0'
                    e.currentTarget.style.background = '#F8F9FC'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{issue.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{issue.title}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '1px' }}>{issue.desc}</div>
                  </div>
                  <span style={{ color: '#94A3B8', fontSize: '14px', fontWeight: 600 }}>→</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: My Tickets History */}
        <div style={{
          background: '#FFFFFF', border: '1.5px solid #E2E8F0',
          borderRadius: '14px', padding: '24px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
        }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
            My Tickets
          </h2>

          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px' }}>
            {['All', 'Open', 'Resolved'].map(t => {
              const active = filter === t
              return (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  style={{
                    background: active ? '#EEF2FF' : 'transparent',
                    border: 'none', borderRadius: '6px',
                    padding: '4px 10px', fontSize: '11px', fontWeight: 600,
                    color: active ? '#6366F1' : '#64748B', cursor: 'pointer',
                    outline: 'none', transition: 'all 0.15s'
                  }}
                >
                  {t}
                </button>
              )
            })}
          </div>

          {/* Tickets List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredTickets.map(ticket => (
              <div
                key={ticket.id}
                style={{
                  background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                  borderRadius: '10px', padding: '16px', animation: 'fadeUp 0.15s ease-out'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>{ticket.subject}</span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <PriorityBadge priority={ticket.priority} />
                    <StatusBadge status={ticket.status} />
                  </div>
                </div>

                <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                  Submitted on {ticket.date}
                </div>

                <div style={{
                  fontSize: '12px', color: '#64748B', marginTop: '8px',
                  background: '#FFFFFF', border: '1px solid #E2E8F0',
                  borderRadius: '6px', padding: '8px', fontStyle: 'italic',
                  wordBreak: 'break-word', lineHeight: '1.4'
                }}>
                  "{ticket.msg}"
                </div>

                {ticket.adminReply && (
                  <div style={{
                    background: '#EEF2FF', border: '1px solid #C7D2FE',
                    borderRadius: '6px', padding: '8px', marginTop: '8px',
                    animation: 'fadeUp 0.2s ease-out'
                  }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#6366F1', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span>💬</span> Support Reply:
                    </div>
                    <div style={{ fontSize: '12px', color: '#4338CA', marginTop: '2px', lineHeight: '1.4' }}>
                      {ticket.adminReply}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {filteredTickets.length === 0 && (
              <div style={{ textAlign: 'center', padding: '36px', color: '#94A3B8', fontSize: '12px' }}>
                No tickets in this category.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Toast Notification */}
      {toast.visible && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 100,
          background: '#FFFFFF', borderLeft: '4px solid #059669',
          color: '#0F172A', padding: '14px 18px', borderRadius: '10px',
          fontSize: '13px', fontWeight: 500,
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          animation: 'fadeUp 0.2s ease-out',
          display: 'flex', alignItems: 'center', gap: '8px',
          maxWidth: '340px'
        }}>
          <span style={{ color: '#059669', fontWeight: 700 }}>✓</span>
          {toast.msg}
        </div>
      )}
    </ClientLayout>
  )
}
