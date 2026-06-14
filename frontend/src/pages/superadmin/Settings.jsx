import { useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Button from '../../components/shared/Button'
import Toggle from '../../components/shared/Toggle'
import { colors } from '../../styles/theme'

/* ── Section wrapper ── */
function Card({ children }) {
  return (
    <div style={{
      background: '#111520',
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '16px',
    }}>
      {children}
    </div>
  )
}

/* ── Section title ── */
function SectionTitle({ children, color }) {
  return (
    <div style={{
      fontSize: '14px', fontWeight: 700,
      color: color ?? colors.text,
      marginBottom: '16px',
      paddingBottom: '12px',
      borderBottom: `1px solid ${colors.border}`,
    }}>
      {children}
    </div>
  )
}

/* ── Toggle row ── */
function ToggleRow({ title, description, value, onToggle, disabled, last }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: last ? 'none' : `1px solid ${colors.border}`,
      gap: '16px',
    }}>
      <div>
        <div style={{
          fontSize: '13px', fontWeight: 600,
          color: disabled ? colors.text3 : colors.text,
        }}>
          {title}
        </div>
        <div style={{ fontSize: '11px', color: colors.text3, marginTop: '3px', lineHeight: 1.5 }}>
          {description}
        </div>
      </div>
      <Toggle on={value} onToggle={onToggle} disabled={disabled} />
    </div>
  )
}

/* ── Input row ── */
function InputRow({ label, value, onChange, type = 'number' }) {
  return (
    <div style={{ marginTop: '16px' }}>
      <label style={{
        display: 'block',
        fontSize: '11px', color: colors.text3,
        textTransform: 'uppercase', letterSpacing: '0.8px',
        fontWeight: 600, marginBottom: '7px',
      }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '140px', background: '#171d2e',
          border: `1px solid ${colors.border}`,
          borderRadius: '8px', padding: '9px 12px',
          color: colors.text, fontSize: '13px', outline: 'none',
        }}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════ */
export default function Settings() {
  /* Platform Settings */
  const [autoDisable,     setAutoDisable]     = useState(true)
  const [newClientEmail,  setNewClientEmail]  = useState(true)
  const [ticketAlerts,    setTicketAlerts]    = useState(true)
  const [trialReminder,   setTrialReminder]   = useState(false)
  const [trialDays,       setTrialDays]       = useState(14)
  const [graceDays,       setGraceDays]       = useState(7)

  /* Communication Settings */
  const [waEnabled,  setWaEnabled]  = useState(true)
  const [emlEnabled, setEmlEnabled] = useState(true)

  return (
    <AdminLayout>

      {/* ── Header ── */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: colors.text }}>Settings</h1>
        <p style={{ fontSize: '13px', color: colors.text2, marginTop: '3px' }}>
          Platform configuration and preferences
        </p>
      </div>

      {/* ══ SECTION 1: Platform Settings ══ */}
      <Card>
        <SectionTitle>Platform Settings</SectionTitle>

        <ToggleRow
          title="Auto-disable on payment overdue"
          description="Automatically disable client after 7 days of non-payment"
          value={autoDisable}
          onToggle={setAutoDisable}
        />
        <ToggleRow
          title="New client email notification"
          description="Send email to admin when new client signs up"
          value={newClientEmail}
          onToggle={setNewClientEmail}
        />
        <ToggleRow
          title="Ticket alerts"
          description="Get notified when new support ticket is created"
          value={ticketAlerts}
          onToggle={setTicketAlerts}
        />
        <ToggleRow
          title="Trial period reminder"
          description="Alert 3 days before client trial expires"
          value={trialReminder}
          onToggle={setTrialReminder}
          last
        />

        {/* Number inputs */}
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', marginTop: '4px' }}>
          <InputRow
            label="Default trial days"
            value={trialDays}
            onChange={setTrialDays}
          />
          <InputRow
            label="Grace period after payment due (days)"
            value={graceDays}
            onChange={setGraceDays}
          />
        </div>
      </Card>

      {/* ══ SECTION 2: Communication Settings ══ */}
      <Card>
        <SectionTitle>Communication Settings</SectionTitle>

        <ToggleRow
          title="WhatsApp enabled globally"
          description="Allow all clients to send WhatsApp messages"
          value={waEnabled}
          onToggle={setWaEnabled}
        />
        <ToggleRow
          title="Email enabled globally"
          description="Allow all clients to send bulk emails"
          value={emlEnabled}
          onToggle={setEmlEnabled}
        />
        <ToggleRow
          title="RCS messaging (Phase 2)"
          description="Rich message format — coming soon"
          value={false}
          onToggle={() => {}}
          disabled
          last
        />
      </Card>

      {/* ══ SECTION 3: Danger Zone ══ */}
      <Card>
        <SectionTitle color="#ff6b6b">Danger Zone</SectionTitle>

        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '16px',
        }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>
              Reset all platform data
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,107,107,0.7)', marginTop: '3px', lineHeight: 1.5 }}>
              This will permanently delete all clients and data
            </div>
          </div>
          <Button variant="danger" size="md" disabled>Reset</Button>
        </div>

        <p style={{
          fontSize: '11px', color: '#ff6b6b',
          marginTop: '14px', lineHeight: 1.6,
        }}>
          ⚠ This action cannot be undone. Contact support before proceeding.
        </p>
      </Card>

    </AdminLayout>
  )
}
