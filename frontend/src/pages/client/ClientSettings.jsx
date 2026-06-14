import { useState, useMemo } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'
import { mockPatients as initialPatients } from '../../data/clientMockData'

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
  transition: 'all 0.15s', fontFamily: 'inherit'
})

export default function ClientSettings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [toast, setToast] = useState({ msg: '', visible: false })

  const showToast = (msg) => {
    setToast({ msg, visible: true })
    setTimeout(() => setToast(p => ({ ...p, visible: false })), 3000)
  }

  /* ── Tab 1: Profile State ── */
  const [profileForm, setProfileForm] = useState({
    businessName: 'Dr. Sharma Clinic',
    ownerName: 'Dr. Amit Sharma',
    phone: '9876543210',
    city: 'Lucknow',
    email: 'amit@clinic.com'
  })
  const [focusedField, setFocused] = useState(null)

  const handleProfileSave = (e) => {
    e.preventDefault()
    showToast('✓ Profile updated successfully')
  }

  /* ── Tab 2: Automation State ── */
  const [reminderOn, setReminderOn] = useState(true)
  const [reminderHours, setReminderHours] = useState('24') // '2h', '6h', '12h', '24h', '48h'
  
  const [followupOn, setFollowupOn] = useState(true)
  const [followupDays, setFollowupDays] = useState('7') // '3', '7', '14', '30' or custom
  const [customDays, setCustomDays] = useState('')

  const [birthdayOn, setBirthdayOn] = useState(true)

  const handleAutomationSave = () => {
    showToast('✓ Automation settings saved')
  }

  /* ── Tab 3: WhatsApp Integration State ── */
  const [senderName, setSenderName] = useState('Dr. Sharma Clinic')
  const [patients, setPatients] = useState(initialPatients)
  const optedOutPatients = useMemo(() => patients.filter(p => p.optedOut), [patients])

  const handleRemoveOptout = (id, name) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, optedOut: false } : p))
    showToast(`✓ Removed ${name} from opt-out list`)
  }

  const handleSaveSenderName = () => {
    showToast('✓ WhatsApp sender name saved')
  }

  /* ── Tab 4: Notifications State ── */
  const [notifications, setNotifications] = useState([
    { id: 1, label: "New appointment notification", desc: "Alert when new appointment is booked", val: true },
    { id: 2, label: "Reminder sent confirmation", desc: "Confirm when nightly reminders are sent", val: true },
    { id: 3, label: "Failed message alert", desc: "Alert when a WhatsApp message fails", val: true },
    { id: 4, label: "Daily summary report", desc: "Email summary every morning at 8 AM", val: false },
    { id: 5, label: "Weekly analytics", desc: "Weekly performance report via email", val: false },
  ])

  const handleToggleNotification = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, val: !n.val } : n))
    showToast('✓ Notification preferences updated')
  }

  return (
    <ClientLayout>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Settings</h1>
        <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
          Manage your clinic preferences and configurations.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '20px', borderBottom: '1px solid #E2E8F0', marginBottom: '24px' }}>
        {[
          { key: 'profile', label: 'Profile' },
          { key: 'automation', label: 'Automation' },
          { key: 'whatsapp', label: 'WhatsApp' },
          { key: 'notifications', label: 'Notifications' },
        ].map(tab => {
          const isActive = activeTab === tab.key
          return (
            <div
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '10px 12px', cursor: 'pointer', fontSize: '13px', color: isActive ? '#6366F1' : '#64748B',
                fontWeight: isActive ? 600 : 400, borderBottom: '2.5px solid',
                borderColor: isActive ? '#6366F1' : 'transparent', transition: 'all 0.15s',
                marginBottom: '-1px'
              }}
            >
              {tab.label}
            </div>
          )
        })}
      </div>

      {/* TAB CONTENTS */}
      <div style={{ animation: 'fadeUp 0.2s ease-out' }}>
        
        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '24px', maxWidth: '640px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={{ fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600, marginBottom: '16px' }}>
              Business Information
            </div>

            <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* 2-Column Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                    Business Name
                  </label>
                  <input
                    value={profileForm.businessName}
                    onChange={e => setProfileForm(p => ({ ...p, businessName: e.target.value }))}
                    onFocus={() => setFocused('bname')} onBlur={() => setFocused(null)}
                    style={inputStyle(focusedField === 'bname')}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                    Owner Name
                  </label>
                  <input
                    value={profileForm.ownerName}
                    onChange={e => setProfileForm(p => ({ ...p, ownerName: e.target.value }))}
                    onFocus={() => setFocused('owner')} onBlur={() => setFocused(null)}
                    style={inputStyle(focusedField === 'owner')}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                    Phone
                  </label>
                  <input
                    value={profileForm.phone}
                    onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                    onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                    style={inputStyle(focusedField === 'phone')}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                    City
                  </label>
                  <input
                    value={profileForm.city}
                    onChange={e => setProfileForm(p => ({ ...p, city: e.target.value }))}
                    onFocus={() => setFocused('city')} onBlur={() => setFocused(null)}
                    style={inputStyle(focusedField === 'city')}
                  />
                </div>
              </div>

              {/* Full Width Info */}
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Email
                </label>
                <input
                  value={profileForm.email}
                  disabled
                  style={{
                    ...inputStyle(false), background: '#F1F5F9', color: '#94A3B8', cursor: 'not-allowed'
                  }}
                />
                <span style={{ display: 'block', fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                  Contact admin to change email
                </span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Business Type
                </label>
                <span style={{
                  display: 'inline-block', background: '#F1F5F9', color: '#64748B',
                  padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600,
                  border: '1px solid #CBD5E1'
                }}>
                  Doctor / Clinic
                </span>
              </div>

              <button
                type="submit"
                style={{
                  alignSelf: 'flex-start', background: '#6366F1', color: '#FFFFFF',
                  border: 'none', borderRadius: '8px', padding: '10px 20px',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  transition: 'background 0.15s', marginTop: '10px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >
                Save Changes
              </button>
            </form>
          </div>
        )}

        {/* AUTOMATION TAB */}
        {activeTab === 'automation' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '640px' }}>
            
            {/* Card 1: Appointment Reminder */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Appointment Reminder</span>
                <Toggle on={reminderOn} onToggle={() => setReminderOn(!reminderOn)} />
              </div>

              {reminderOn && (
                <div style={{ animation: 'fadeUp 0.15s ease-out' }}>
                  <div style={{ fontSize: '12px', color: '#374151', fontWeight: 500, marginBottom: '8px' }}>
                    Send reminder before appointment
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                    {['2', '6', '12', '24', '48'].map(hr => {
                      const active = reminderHours === hr
                      return (
                        <button
                          key={hr}
                          onClick={() => setReminderHours(hr)}
                          style={{
                            padding: '6px 12px', borderRadius: '20px', fontSize: '12px',
                            fontWeight: 600, cursor: 'pointer', outline: 'none',
                            border: active ? '1.5px solid #6366F1' : '1.5px solid #E2E8F0',
                            background: active ? '#6366F1' : '#FFFFFF',
                            color: active ? '#FFFFFF' : '#64748B',
                            transition: 'all 0.12s'
                          }}
                        >
                          {hr}h
                        </button>
                      )
                    })}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748B', fontStyle: 'italic', marginTop: '6px' }}>
                    💡 Reminder will send at {reminderHours} hours before each appointment
                  </div>
                </div>
              )}
            </div>

            {/* Card 2: Follow-up Messages */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Follow-up Messages</span>
                <Toggle on={followupOn} onToggle={() => setFollowupOn(!followupOn)} />
              </div>

              {followupOn && (
                <div style={{ animation: 'fadeUp 0.15s ease-out', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#374151', fontWeight: 500 }}>
                    Send follow-up after last visit
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {['3', '7', '14', '30'].map(d => {
                      const active = followupDays === d
                      return (
                        <button
                          key={d}
                          onClick={() => { setFollowupDays(d); setCustomDays('') }}
                          style={{
                            padding: '6px 12px', borderRadius: '20px', fontSize: '12px',
                            fontWeight: 600, cursor: 'pointer', outline: 'none',
                            border: active ? '1.5px solid #6366F1' : '1.5px solid #E2E8F0',
                            background: active ? '#6366F1' : '#FFFFFF',
                            color: active ? '#FFFFFF' : '#64748B',
                            transition: 'all 0.12s'
                          }}
                        >
                          {d} days
                        </button>
                      )
                    })}
                    <input
                      type="number"
                      placeholder="Custom days..."
                      value={customDays}
                      onChange={e => {
                        setCustomDays(e.target.value)
                        setFollowupDays(e.target.value)
                      }}
                      style={{
                        width: '110px', padding: '5px 10px', borderRadius: '20px',
                        border: customDays ? '1.5px solid #6366F1' : '1.5px solid #E2E8F0',
                        outline: 'none', fontSize: '12px', background: '#F8F9FC', textAlign: 'center'
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748B', fontStyle: 'italic' }}>
                    💡 Follow-up sends {followupDays || '[n]'} days after each patient's last visit
                  </div>
                </div>
              )}
            </div>

            {/* Card 3: Birthday Wishes */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Birthday Wishes</span>
                <Toggle on={birthdayOn} onToggle={() => setBirthdayOn(!birthdayOn)} />
              </div>

              {birthdayOn && (
                <div style={{ animation: 'fadeUp 0.15s ease-out' }}>
                  <div style={{
                    background: '#EEF2FF', border: '1.5px solid #C7D2FE',
                    borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#4338CA'
                  }}>
                    🎂 Birthday wishes send at 9:00 AM on each patient's birthday
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px' }}>
                    Requires date of birth in patient profile
                  </div>
                </div>
              )}
            </div>

            {/* Save Buttons */}
            <button
              onClick={handleAutomationSave}
              style={{
                alignSelf: 'flex-start', background: '#6366F1', color: '#FFFFFF',
                border: 'none', borderRadius: '8px', padding: '10px 20px',
                fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                transition: 'background 0.15s', marginTop: '10px'
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
              onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
            >
              Save Automation Settings
            </button>

          </div>
        )}

        {/* WHATSAPP TAB */}
        {activeTab === 'whatsapp' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '640px' }}>
            
            {/* Connection Status */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '16px 20px',
              display: 'flex', alignItems: 'center', gap: '14px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%', background: '#F0FDF4',
                fontSize: '20px', color: '#059669', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}>
                💬
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>+91 9876543210</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669', display: 'inline-block' }} />
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#059669' }}>Connected</span>
                </div>
              </div>
              <a
                href="#disconnect"
                onClick={e => { e.preventDefault(); alert('Requesting disconnect code from admin...') }}
                style={{ fontSize: '12px', fontWeight: 600, color: '#DC2626', textDecoration: 'none', marginLeft: 'auto' }}
              >
                Disconnect
              </a>
            </div>

            {/* Sender Name */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>Sender Name</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <input
                    value={senderName}
                    onChange={e => setSenderName(e.target.value)}
                    style={inputStyle(false)}
                  />
                  <span style={{ display: 'block', fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                    This name appears in patient messages
                  </span>
                </div>
                <button
                  onClick={handleSaveSenderName}
                  style={{
                    background: '#6366F1', color: '#FFFFFF', border: 'none',
                    borderRadius: '8px', padding: '0 18px', height: '38px',
                    fontSize: '12px', fontWeight: 600, cursor: 'pointer', transition: 'background 0.12s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                  onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
                >
                  Save
                </button>
              </div>
            </div>

            {/* Approved Templates */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>Approved Templates</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { name: "appointment_reminder", status: "approved" },
                  { name: "follow_up", status: "approved" },
                  { name: "birthday_wish", status: "pending" },
                  { name: "offer_promotion", status: "approved" },
                ].map(tpl => {
                  const isApproved = tpl.status === 'approved'
                  return (
                    <div
                      key={tpl.name}
                      style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '10px 12px', background: '#F8F9FC', borderRadius: '8px', border: '1px solid #E2E8F0'
                      }}
                    >
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#4b5563', fontFamily: 'monospace' }}>{tpl.name}</span>
                      <span style={{
                        fontSize: '10px', fontWeight: 700,
                        color: isApproved ? '#059669' : '#D97706',
                        background: isApproved ? '#F0FDF4' : '#FFFBEB',
                        border: `1px solid ${isApproved ? '#BBF7D0' : '#FDE68A'}`,
                        padding: '2px 8px', borderRadius: '12px', textTransform: 'capitalize'
                      }}>
                        {tpl.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Opt-out Management */}
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 4px 0' }}>Opt-out Management</h3>
              <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 12px 0' }}>{optedOutPatients.length} patients opted out</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
                {optedOutPatients.map(p => (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '10px 12px', background: '#FEF2F2', borderRadius: '8px', border: '1px solid #FECACA'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>{p.name}</span>
                      <span style={{ fontSize: '11px', color: '#64748B', marginLeft: '8px' }}>({p.phone})</span>
                    </div>
                    <button
                      onClick={() => handleRemoveOptout(p.id, p.name)}
                      style={{
                        background: '#FFFFFF', border: '1.5px solid #E2E8F0', borderRadius: '6px',
                        padding: '4px 10px', fontSize: '10px', fontWeight: 600, color: '#64748B',
                        cursor: 'pointer', transition: 'all 0.12s'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#6366F1'
                        e.currentTarget.style.color = '#6366F1'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#E2E8F0'
                        e.currentTarget.style.color = '#64748B'
                      }}
                    >
                      Remove from opt-out
                    </button>
                  </div>
                ))}
                {optedOutPatients.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '16px', color: '#94A3B8', fontSize: '11px' }}>
                    No patients have opted out.
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === 'notifications' && (
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '10px 24px', maxWidth: '640px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            {notifications.map((n, idx) => (
              <div
                key={n.id}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '16px 0', borderBottom: idx < notifications.length - 1 ? '1px solid #F1F5F9' : 'none'
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{n.label}</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>{n.desc}</div>
                </div>
                <Toggle on={n.val} onToggle={() => handleToggleNotification(n.id)} />
              </div>
            ))}
          </div>
        )}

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
