import { useState, useMemo } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'
import { mockAppointments } from '../../data/clientMockData'

/* ─── helpers ─── */
const TODAY    = '2025-06-14'
const TOMORROW = '2025-06-15'
const WEEK_END = '2025-06-21'

function Avatar({ name, size = 32, fontSize = 13 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: '#EEF2FF', color: '#6366F1',
      fontWeight: 700, fontSize, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      {name.charAt(0).toUpperCase()}
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    confirmed: { bg: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' },
    pending:   { bg: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
    cancelled: { bg: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' },
  }
  const s = map[status] ?? map.pending
  return (
    <span style={{ padding: '2px 9px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, textTransform: 'capitalize', background: s.bg, color: s.color, border: s.border }}>
      {status}
    </span>
  )
}

function Toggle({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: 40, height: 22, borderRadius: 11,
        background: on ? '#6366F1' : '#CBD5E1',
        position: 'relative', cursor: 'pointer',
        transition: 'background 0.2s', flexShrink: 0
      }}
    >
      <div style={{
        position: 'absolute', top: 3,
        left: on ? 21 : 3,
        width: 16, height: 16, borderRadius: '50%',
        background: '#FFFFFF', transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
      }} />
    </div>
  )
}

const inputStyle = (focused) => ({
  width: '100%', boxSizing: 'border-box',
  background: focused ? '#FFFFFF' : '#F8F9FC',
  border: `1.5px solid ${focused ? '#6366F1' : '#E2E8F0'}`,
  boxShadow: focused ? '0 0 0 3px #6366F115' : 'none',
  borderRadius: '8px', padding: '10px 12px',
  color: '#0F172A', fontSize: '13px', outline: 'none',
  marginBottom: '12px', transition: 'all 0.15s',
  fontFamily: 'inherit'
})

const errStyle = (hasErr, focused) => ({
  ...inputStyle(focused),
  borderColor: hasErr ? '#DC2626' : focused ? '#6366F1' : '#E2E8F0',
  boxShadow: hasErr ? '0 0 0 3px #DC262610' : focused ? '0 0 0 3px #6366F115' : 'none',
})

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase',
      letterSpacing: '0.8px', fontWeight: 600,
      marginTop: '20px', paddingTop: '16px', marginBottom: '10px',
      borderTop: '1px solid #F1F5F9'
    }}>{children}</div>
  )
}

function FieldWrap({ label, error, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '5px' }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: '11px', color: '#DC2626', marginTop: '-8px', marginBottom: '10px' }}>{error}</div>}
    </div>
  )
}

/* ═══════════════════════════════════════════════ */
export default function Appointments() {
  const [appointments, setAppointments] = useState(mockAppointments)
  const [activeTab, setActiveTab]       = useState('All')
  const [autoReminder, setAutoReminder] = useState(true)
  const [showDrawer, setShowDrawer]     = useState(false)
  const [toast, setToast]               = useState({ msg: '', type: 'success', visible: false })

  const emptyForm = { name: '', phone: '', date: '', time: '', type: '', notes: '', reminder: true }
  const [form, setForm]         = useState(emptyForm)
  const [errors, setErrors]     = useState({})
  const [focusField, setFocus]  = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type, visible: true })
    setTimeout(() => setToast(p => ({ ...p, visible: false })), 3000)
  }

  /* ── stats ── */
  const stats = useMemo(() => {
    const confirmed = appointments.filter(a => a.status === 'confirmed').length
    const pending   = appointments.filter(a => a.status === 'pending').length
    const cancelled = appointments.filter(a => a.status === 'cancelled').length
    return { confirmed, pending, cancelled }
  }, [appointments])

  /* ── filter ── */
  const filtered = useMemo(() => {
    if (activeTab === 'All')       return appointments
    if (activeTab === 'Today')     return appointments.filter(a => a.date === TODAY)
    if (activeTab === 'Tomorrow')  return appointments.filter(a => a.date === TOMORROW)
    if (activeTab === 'This Week') return appointments.filter(a => a.date >= TODAY && a.date <= WEEK_END)
    if (activeTab === 'Cancelled') return appointments.filter(a => a.status === 'cancelled')
    return appointments
  }, [appointments, activeTab])

  /* ── actions ── */
  const update = (id, patch) =>
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...patch } : a))

  const handleConfirm = (id) => {
    update(id, { status: 'confirmed' })
    showToast('Appointment confirmed')
  }

  const handleCancel = (id) => {
    if (window.confirm('Cancel this appointment?')) {
      update(id, { status: 'cancelled' })
      showToast('Appointment cancelled', 'error')
    }
  }

  const handleReminder = (id, name) => {
    update(id, { reminderSent: true })
    showToast(`WhatsApp reminder sent to ${name}!`)
  }

  const handleRestore = (id) => {
    update(id, { status: 'pending' })
    showToast('Appointment restored')
  }

  /* ── drawer submit ── */
  const handleBook = () => {
    const errs = {}
    if (!form.name.trim())  errs.name  = 'This field is required'
    if (!form.phone.trim()) errs.phone = 'This field is required'
    if (!form.date)         errs.date  = 'This field is required'
    if (!form.time)         errs.time  = 'This field is required'
    if (!form.type)         errs.type  = 'This field is required'
    if (Object.keys(errs).length) { setErrors(errs); return }

    const newApt = {
      id: Date.now(),
      patientName: form.name, phone: form.phone,
      date: form.date, time: form.time,
      type: form.type, notes: form.notes,
      status: 'pending', reminderSent: false
    }
    setAppointments(prev => [newApt, ...prev])
    setForm(emptyForm); setErrors({})
    setShowDrawer(false)
    showToast(
      form.reminder
        ? 'Appointment booked! Reminder will send tonight at 9 PM'
        : 'Appointment booked'
    )
  }

  const TABS = ['All', 'Today', 'Tomorrow', 'This Week', 'Cancelled']

  return (
    <ClientLayout>
      <style>{`
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeUp  { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse   { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Appointments</h1>
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
            Reminders auto-send at 9 PM daily
          </p>
        </div>
        <button
          onClick={() => { setForm(emptyForm); setErrors({}); setShowDrawer(true) }}
          style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '8px 18px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'background 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
          onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
        >+ Book Appointment</button>
      </div>

      {/* ── AUTO-REMINDER BANNER ── */}
      <div style={{
        background: 'linear-gradient(135deg, #EEF2FF, #F0FDFA)',
        border: '1.5px solid #C7D2FE', borderRadius: '12px',
        padding: '14px 18px', margin: '16px 0',
        display: 'flex', alignItems: 'center', gap: '14px'
      }}>
        <span style={{ fontSize: '22px' }}>🤖</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#6366F1' }}>Nightly auto-reminder is active</div>
          <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
            Reminders send automatically every night at 9 PM
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {autoReminder && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: '#059669', display: 'inline-block',
                animation: 'pulse 1.5s infinite ease-in-out'
              }} />
              <span style={{ fontSize: '11px', color: '#059669', fontWeight: 600 }}>Live</span>
            </div>
          )}
          <Toggle on={autoReminder} onToggle={() => setAutoReminder(v => !v)} />
        </div>
      </div>

      {/* ── STATS CARDS ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { icon: '✅', label: 'Confirmed', count: stats.confirmed, iconBg: '#F0FDF4', valueColor: '#059669' },
          { icon: '⏳', label: 'Pending',   count: stats.pending,   iconBg: '#FFFBEB', valueColor: '#D97706' },
          { icon: '❌', label: 'Cancelled', count: stats.cancelled, iconBg: '#FEF2F2', valueColor: '#DC2626' },
        ].map(card => (
          <div key={card.label} style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '12px', padding: '16px 20px',
            display: 'flex', alignItems: 'center', gap: '14px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '10px',
              background: card.iconBg, fontSize: '18px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>{card.icon}</div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: card.valueColor, lineHeight: 1 }}>{card.count}</div>
              <div style={{ fontSize: '11px', color: '#64748B', marginTop: '3px' }}>{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── FILTER TABS ── */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {TABS.map(tab => {
          const active = activeTab === tab
          return (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '7px 16px', borderRadius: '8px', fontSize: '13px',
              cursor: 'pointer', border: '1.5px solid',
              borderColor: active ? '#6366F1' : '#E2E8F0',
              background: active ? '#EEF2FF' : '#FFFFFF',
              color: active ? '#6366F1' : '#64748B',
              fontWeight: active ? 600 : 400, transition: 'all 0.15s', outline: 'none'
            }}>{tab}</button>
          )
        })}
      </div>

      {/* ── TABLE ── */}
      <div style={{
        background: '#FFFFFF', border: '1.5px solid #E2E8F0',
        borderRadius: '14px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8F9FC', borderBottom: '1.5px solid #E2E8F0' }}>
              {['Patient', 'Date & Time', 'Type', 'Status', 'Reminder', 'Actions'].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: '11px', color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: '48px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>📅</div>
                <div style={{ fontSize: '13px', color: '#94A3B8' }}>No appointments in this category</div>
              </td></tr>
            ) : filtered.map((apt, idx) => (
              <tr
                key={apt.id}
                style={{ borderBottom: idx < filtered.length - 1 ? '1px solid #F1F5F9' : 'none', transition: 'background 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#F8F9FC'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Patient */}
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Avatar name={apt.patientName} />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{apt.patientName}</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '1px' }}>{apt.phone}</div>
                    </div>
                  </div>
                </td>

                {/* Date & Time */}
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{apt.date}</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>⏰ {apt.time}</div>
                </td>

                {/* Type */}
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ background: '#F1F5F9', color: '#64748B', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 500 }}>{apt.type}</span>
                </td>

                {/* Status */}
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge status={apt.status} />
                </td>

                {/* Reminder */}
                <td style={{ padding: '14px 16px', fontSize: '12px' }}>
                  {apt.reminderSent
                    ? <span style={{ color: '#059669', fontWeight: 600 }}>✓ Sent</span>
                    : apt.status !== 'cancelled'
                      ? <span style={{ color: '#94A3B8' }}>Pending</span>
                      : <span style={{ color: '#CBD5E1' }}>—</span>
                  }
                </td>

                {/* Actions */}
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {apt.status === 'pending' && (<>
                      <ActionBtn onClick={() => handleConfirm(apt.id)}
                        style={{ background: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' }}>Confirm</ActionBtn>
                      <ActionBtn onClick={() => handleCancel(apt.id)}
                        style={{ background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' }}>Cancel</ActionBtn>
                    </>)}
                    {apt.status === 'confirmed' && (<>
                      {!apt.reminderSent && (
                        <ActionBtn onClick={() => handleReminder(apt.id, apt.patientName)}
                          style={{ background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE' }}>Send Reminder</ActionBtn>
                      )}
                      <ActionBtn onClick={() => handleCancel(apt.id)}
                        style={{ background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' }}>Cancel</ActionBtn>
                    </>)}
                    {apt.status === 'cancelled' && (
                      <ActionBtn onClick={() => handleRestore(apt.id)}
                        style={{ background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0' }}>Restore</ActionBtn>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ══════════════════════════════════════════
          BOOK APPOINTMENT DRAWER
      ══════════════════════════════════════════ */}
      {showDrawer && (
        <>
          <div onClick={() => setShowDrawer(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.3)', zIndex: 40 }} />
          <div style={{
            position: 'fixed', right: 0, top: 0, width: '440px', height: '100vh',
            background: '#FFFFFF', borderLeft: '1.5px solid #E2E8F0',
            zIndex: 50, overflowY: 'auto', padding: '24px', boxSizing: 'border-box',
            boxShadow: '-4px 0 24px rgba(0,0,0,0.08)',
            animation: 'slideIn 0.22s ease-out',
            display: 'flex', flexDirection: 'column'
          }}>
            {/* Drawer Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A' }}>Book Appointment</span>
              <CloseBtn onClick={() => setShowDrawer(false)} />
            </div>

            {/* Patient Info */}
            <SectionLabel>Patient Info</SectionLabel>
            <FieldWrap label="Patient Name *" error={errors.name}>
              <input value={form.name} placeholder="Type patient name..."
                onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: '' })) }}
                onFocus={() => setFocus('name')} onBlur={() => setFocus(null)}
                style={errStyle(errors.name, focusField === 'name')} />
            </FieldWrap>
            <FieldWrap label="Phone *" error={errors.phone}>
              <input value={form.phone} placeholder="9876XXXXXX"
                onChange={e => { setForm(p => ({ ...p, phone: e.target.value })); setErrors(p => ({ ...p, phone: '' })) }}
                onFocus={() => setFocus('phone')} onBlur={() => setFocus(null)}
                style={errStyle(errors.phone, focusField === 'phone')} />
            </FieldWrap>

            {/* Appointment Details */}
            <SectionLabel>Appointment Details</SectionLabel>
            <FieldWrap label="Date *" error={errors.date}>
              <input type="date" value={form.date} min={TODAY}
                onChange={e => { setForm(p => ({ ...p, date: e.target.value })); setErrors(p => ({ ...p, date: '' })) }}
                onFocus={() => setFocus('date')} onBlur={() => setFocus(null)}
                style={errStyle(errors.date, focusField === 'date')} />
            </FieldWrap>
            <FieldWrap label="Time *" error={errors.time}>
              <input type="time" value={form.time}
                onChange={e => { setForm(p => ({ ...p, time: e.target.value })); setErrors(p => ({ ...p, time: '' })) }}
                onFocus={() => setFocus('time')} onBlur={() => setFocus(null)}
                style={errStyle(errors.time, focusField === 'time')} />
            </FieldWrap>
            <FieldWrap label="Appointment Type *" error={errors.type}>
              <select value={form.type}
                onChange={e => { setForm(p => ({ ...p, type: e.target.value })); setErrors(p => ({ ...p, type: '' })) }}
                style={{ ...errStyle(errors.type, false), cursor: 'pointer', appearance: 'auto' }}>
                <option value="">-- Select type --</option>
                {['General Checkup','BP Check','Diabetes Consultation','Routine Checkup','Follow-up','Post-surgery','Dental Checkup','Physiotherapy','Salon Service','Coaching Session','Other'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </FieldWrap>
            <FieldWrap label="Notes">
              <textarea rows={3} value={form.notes} placeholder="Any special notes..."
                onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                onFocus={() => setFocus('notes')} onBlur={() => setFocus(null)}
                style={{ ...inputStyle(focusField === 'notes'), resize: 'vertical' }} />
            </FieldWrap>

            {/* Reminder */}
            <SectionLabel>Reminder</SectionLabel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Send WhatsApp reminder</div>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Patient will be reminded tonight at 9 PM</div>
              </div>
              <Toggle on={form.reminder} onToggle={() => setForm(p => ({ ...p, reminder: !p.reminder }))} />
            </div>

            <div style={{ flex: 1 }} />

            {/* Footer */}
            <div style={{ borderTop: '1.5px solid #E2E8F0', paddingTop: '16px' }}>
              <button onClick={handleBook}
                style={{ width: '100%', background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >Book Appointment</button>
            </div>
          </div>
        </>
      )}

      {/* ── TOAST ── */}
      {toast.visible && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 100,
          background: '#FFFFFF',
          borderLeft: `4px solid ${toast.type === 'error' ? '#DC2626' : '#059669'}`,
          color: '#0F172A', padding: '14px 18px', borderRadius: '10px',
          fontSize: '13px', fontWeight: 500,
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          animation: 'fadeUp 0.2s ease-out',
          display: 'flex', alignItems: 'center', gap: '8px',
          maxWidth: '340px'
        }}>
          <span style={{ color: toast.type === 'error' ? '#DC2626' : '#059669', fontWeight: 700 }}>
            {toast.type === 'error' ? '✕' : '✓'}
          </span>
          {toast.msg}
        </div>
      )}
    </ClientLayout>
  )
}

/* ─── tiny helper components ─── */
function ActionBtn({ children, onClick, style }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: '6px', padding: '5px 10px', fontSize: '11px',
        fontWeight: 600, cursor: 'pointer', outline: 'none',
        transition: 'all 0.15s', opacity: hov ? 0.82 : 1,
        ...style
      }}
    >{children}</button>
  )
}

function CloseBtn({ onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 28, height: 28, borderRadius: '6px', outline: 'none',
        border: `1px solid ${hov ? '#FECACA' : '#E2E8F0'}`,
        background: '#F8F9FC', color: hov ? '#DC2626' : '#94A3B8',
        fontSize: '14px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s'
      }}
    >✕</button>
  )
}
