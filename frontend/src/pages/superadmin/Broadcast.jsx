import { useState, useMemo } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import Toast from '../../components/shared/Toast'
import { colors } from '../../styles/theme'

export default function Broadcast() {
  const [step, setStep] = useState(1) // 1, 2, 3
  const [recipientOption, setRecipientOption] = useState('all') // 'all', 'plan', 'type', 'due'
  const [selectedPlans, setSelectedPlans] = useState({ basic: false, pro: false, premium: false })
  const [selectedTypes, setSelectedTypes] = useState({ doctor: false, salon: false, coaching: false, physio: false })
  
  const [channel, setChannel] = useState('whatsapp') // 'whatsapp', 'email'
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  
  const [historyList, setHistoryList] = useState([
    {
      id: 1,
      msg: "Platform maintenance tonight 11 PM. Standard backup will be run. Downtime approx 15 mins.",
      recipients: 24,
      channel: "whatsapp",
      date: "2025-06-10",
      status: "delivered"
    },
    {
      id: 2,
      msg: "New feature: Excel import now available. Import up to 500 rows at once in the client drawer.",
      recipients: 22,
      channel: "email",
      date: "2025-06-05",
      status: "delivered"
    },
    {
      id: 3,
      msg: "Payment due reminder — please renew your subscription before the grace period ends.",
      recipients: 3,
      channel: "whatsapp",
      date: "2025-06-01",
      status: "delivered"
    }
  ])
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false })

  const showToast = (msg, type = 'success') => {
    setToast({ message: msg, type, visible: true })
  }

  // 1. Dynamic recipient count calculation
  const recipientCount = useMemo(() => {
    if (recipientOption === 'all') {
      return 24
    }
    if (recipientOption === 'due') {
      return 3
    }
    if (recipientOption === 'plan') {
      let count = 0
      if (selectedPlans.basic) count += 8
      if (selectedPlans.pro) count += 10
      if (selectedPlans.premium) count += 6
      return count
    }
    if (recipientOption === 'type') {
      let count = 0
      if (selectedTypes.doctor) count += 9
      if (selectedTypes.salon) count += 6
      if (selectedTypes.coaching) count += 5
      if (selectedTypes.physio) count += 4
      return count
    }
    return 0
  }, [recipientOption, selectedPlans, selectedTypes])

  // Templates handler
  const handleApplyTemplate = (title, body) => {
    setMessage(body)
    if (channel === 'email') {
      setSubject(title.replace(/[^\w\s:—]/g, '').trim())
    }
  }

  const handleNextStep = () => {
    if (step === 1) {
      if (recipientOption === 'plan' && !selectedPlans.basic && !selectedPlans.pro && !selectedPlans.premium) {
        showToast('Please select at least one plan', 'error')
        return
      }
      if (recipientOption === 'type' && !selectedTypes.doctor && !selectedTypes.salon && !selectedTypes.coaching && !selectedTypes.physio) {
        showToast('Please select at least one business type', 'error')
        return
      }
      setStep(2)
    } else if (step === 2) {
      if (!message.trim()) {
        showToast('Please compose a message first', 'error')
        return
      }
      if (channel === 'email' && !subject.trim()) {
        showToast('Please enter an email subject', 'error')
        return
      }
      setStep(3)
    }
  }

  const handleBackStep = () => {
    setStep(prev => Math.max(1, prev - 1))
  }

  const handleSend = () => {
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      const count = recipientCount
      
      // Add to history
      const newHistory = {
        id: Date.now(),
        msg: message,
        recipients: count,
        channel,
        date: new Date().toISOString().split('T')[0],
        status: 'delivered'
      }
      setHistoryList(prev => [newHistory, ...prev])
      showToast(`Announcement sent to ${count} clients!`, 'success')
      
      // Reset form
      setStep(1)
      setRecipientOption('all')
      setSelectedPlans({ basic: false, pro: false, premium: false })
      setSelectedTypes({ doctor: false, salon: false, coaching: false, physio: false })
      setChannel('whatsapp')
      setSubject('')
      setMessage('')
    }, 2000)
  }

  const templates = [
    {
      title: "📢 Platform maintenance notice",
      body: "Dear client, please note that our platform will undergo scheduled maintenance tonight from 11:00 PM to 01:00 AM IST. Some services might be temporarily offline."
    },
    {
      title: "💳 Payment reminder",
      body: "Dear partner, this is a gentle reminder that your subscription payment is due. Please clear your dues inside the Billing tab to ensure uninterrupted service."
    },
    {
      title: "🎉 New feature announcement",
      body: "Great news! We have rolled out our new analytics charts and custom broadcast tool today. Explore these fresh tools inside your Super Admin panel."
    },
    {
      title: "⚠ Important update",
      body: "Attention: We have updated our WhatsApp template approval workflows to match the latest Meta APIs. Please review the updated guide in documentation."
    }
  ]

  return (
    <AdminLayout>
      <div style={{ paddingBottom: '40px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: colors.text }}>
            Admin Broadcast
          </h1>
          <p style={{ fontSize: '13px', color: colors.text2, marginTop: '4px' }}>
            Send announcements to all your clients
          </p>
        </div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '24px',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Compose Wizard */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '24px'
          }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: colors.text, marginBottom: '20px' }}>
              Send Announcement
            </h3>

            {/* Horizontal Step Indicator */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '32px',
              position: 'relative'
            }}>
              {/* Connecting lines */}
              <div style={{
                position: 'absolute',
                top: '14px',
                left: '40px',
                right: '40px',
                height: '2px',
                background: colors.border,
                zIndex: 1
              }} />
              <div style={{
                position: 'absolute',
                top: '14px',
                left: '40px',
                width: step === 2 ? '50%' : step === 3 ? '100%' : '0%',
                height: '2px',
                background: colors.purple,
                zIndex: 2,
                transition: 'width 0.3s ease'
              }} />

              {/* Step 1 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: step > 1 ? colors.green : (step === 1 ? colors.purple : colors.bg4),
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  boxShadow: step === 1 ? '0 0 12px rgba(123, 110, 246, 0.4)' : 'none'
                }}>
                  {step > 1 ? '✓' : '1'}
                </div>
                <span style={{ fontSize: '11.5px', color: step >= 1 ? colors.text : colors.text3, marginTop: '6px', fontWeight: 500 }}>Recipients</span>
              </div>

              {/* Step 2 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: step > 2 ? colors.green : (step === 2 ? colors.purple : colors.bg4),
                  color: step > 2 ? '#fff' : (step === 2 ? '#fff' : colors.text3),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  boxShadow: step === 2 ? '0 0 12px rgba(123, 110, 246, 0.4)' : 'none'
                }}>
                  {step > 2 ? '✓' : '2'}
                </div>
                <span style={{ fontSize: '11.5px', color: step >= 2 ? colors.text : colors.text3, marginTop: '6px', fontWeight: 500 }}>Message</span>
              </div>

              {/* Step 3 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: step === 3 ? colors.purple : colors.bg4,
                  color: step === 3 ? '#fff' : colors.text3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  boxShadow: step === 3 ? '0 0 12px rgba(123, 110, 246, 0.4)' : 'none'
                }}>
                  3
                </div>
                <span style={{ fontSize: '11.5px', color: step === 3 ? colors.text : colors.text3, marginTop: '6px', fontWeight: 500 }}>Send</span>
              </div>
            </div>

            {/* STEP 1: RECIPIENTS */}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '12.5px', color: colors.text2, marginBottom: '4px', fontWeight: 500 }}>Choose target audience:</div>

                {/* Option 1: All */}
                <div
                  onClick={() => setRecipientOption('all')}
                  style={{
                    border: `1px solid ${recipientOption === 'all' ? colors.purple : colors.border}`,
                    background: recipientOption === 'all' ? `${colors.purple}08` : 'transparent',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>All Clients (24)</span>
                    <input
                      type="radio"
                      checked={recipientOption === 'all'}
                      onChange={() => {}}
                      style={{ accentColor: colors.purple }}
                    />
                  </div>
                  <span style={{ fontSize: '11px', color: colors.text2, display: 'block', marginTop: '4px' }}>Send to all active clients</span>
                </div>

                {/* Option 2: By Plan */}
                <div
                  onClick={() => setRecipientOption('plan')}
                  style={{
                    border: `1px solid ${recipientOption === 'plan' ? colors.purple : colors.border}`,
                    background: recipientOption === 'plan' ? `${colors.purple}08` : 'transparent',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: recipientOption === 'plan' ? '12px' : '0' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>By Plan</span>
                    <input
                      type="radio"
                      checked={recipientOption === 'plan'}
                      onChange={() => {}}
                      style={{ accentColor: colors.purple }}
                    />
                  </div>
                  {recipientOption === 'plan' ? (
                    <div style={{ display: 'flex', gap: '16px', paddingLeft: '2px' }} onClick={e => e.stopPropagation()}>
                      {['Basic', 'Pro', 'Premium'].map(p => {
                        const key = p.toLowerCase()
                        return (
                          <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: colors.text, cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              checked={selectedPlans[key]}
                              onChange={(e) => setSelectedPlans(prev => ({ ...prev, [key]: e.target.checked }))}
                              style={{ accentColor: colors.purple }}
                            />
                            {p}
                          </label>
                        )
                      })}
                    </div>
                  ) : (
                    <span style={{ fontSize: '11px', color: colors.text2, display: 'block', marginTop: '4px' }}>Filter clients by their subscription plan</span>
                  )}
                </div>

                {/* Option 3: By Business Type */}
                <div
                  onClick={() => setRecipientOption('type')}
                  style={{
                    border: `1px solid ${recipientOption === 'type' ? colors.purple : colors.border}`,
                    background: recipientOption === 'type' ? `${colors.purple}08` : 'transparent',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: recipientOption === 'type' ? '12px' : '0' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>By Business Type</span>
                    <input
                      type="radio"
                      checked={recipientOption === 'type'}
                      onChange={() => {}}
                      style={{ accentColor: colors.purple }}
                    />
                  </div>
                  {recipientOption === 'type' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px', paddingLeft: '2px' }} onClick={e => e.stopPropagation()}>
                      {[
                        { key: 'doctor', label: 'Doctor (9)' },
                        { key: 'salon', label: 'Salon (6)' },
                        { key: 'coaching', label: 'Coaching (5)' },
                        { key: 'physio', label: 'Physio (4)' }
                      ].map(t => (
                        <label key={t.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: colors.text, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={selectedTypes[t.key]}
                            onChange={(e) => setSelectedTypes(prev => ({ ...prev, [t.key]: e.target.checked }))}
                            style={{ accentColor: colors.purple }}
                          />
                          {t.label}
                        </label>
                      ))}
                    </div>
                  ) : (
                    <span style={{ fontSize: '11px', color: colors.text2, display: 'block', marginTop: '4px' }}>Filter clients by sector category</span>
                  )}
                </div>

                {/* Option 4: Payment Due Only */}
                <div
                  onClick={() => setRecipientOption('due')}
                  style={{
                    border: `1px solid ${recipientOption === 'due' ? colors.purple : colors.border}`,
                    background: recipientOption === 'due' ? `${colors.purple}08` : 'transparent',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>Payment Due Only</span>
                    <input
                      type="radio"
                      checked={recipientOption === 'due'}
                      onChange={() => {}}
                      style={{ accentColor: colors.purple }}
                    />
                  </div>
                  <span style={{ fontSize: '11px', color: colors.text2, display: 'block', marginTop: '4px' }}>Send reminder to clients with due payment</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                  <Button variant="primary" onClick={handleNextStep}>Next →</Button>
                </div>
              </div>
            )}

            {/* STEP 2: MESSAGE */}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                
                {/* Channel select */}
                <div>
                  <label style={{ fontSize: '11px', color: colors.text2, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Communication Channel</label>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    
                    {/* WhatsApp option */}
                    <div
                      onClick={() => setChannel('whatsapp')}
                      style={{
                        flex: 1,
                        border: `1.5px solid ${channel === 'whatsapp' ? colors.purple : colors.border}`,
                        background: channel === 'whatsapp' ? `${colors.purple}05` : 'transparent',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: 600,
                        fontSize: '13px',
                        color: channel === 'whatsapp' ? colors.text : colors.text2,
                        transition: 'all 0.15s'
                      }}
                    >
                      💬 WhatsApp
                    </div>

                    {/* Email option */}
                    <div
                      onClick={() => setChannel('email')}
                      style={{
                        flex: 1,
                        border: `1.5px solid ${channel === 'email' ? colors.purple : colors.border}`,
                        background: channel === 'email' ? `${colors.purple}05` : 'transparent',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: 600,
                        fontSize: '13px',
                        color: channel === 'email' ? colors.text : colors.text2,
                        transition: 'all 0.15s'
                      }}
                    >
                      ✉ Email
                    </div>
                  </div>
                </div>

                {/* Subject Line (Email only) */}
                {channel === 'email' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '11.5px', color: colors.text2, fontWeight: 500 }}>Subject Line</label>
                    <input
                      type="text"
                      placeholder="e.g. Platform scheduled maintenance"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      style={{
                        background: colors.bg3,
                        border: `1px solid ${colors.border}`,
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: colors.text,
                        fontSize: '13px',
                        outline: 'none',
                        transition: 'border-color 0.15s'
                      }}
                    />
                  </div>
                )}

                {/* Textarea message box */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11.5px', color: colors.text2, fontWeight: 500 }}>Message Content</label>
                  <textarea
                    placeholder="Type your announcement here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      background: '#171d2e', // colors.bg3
                      border: `1px solid ${colors.border}`,
                      borderRadius: '8px',
                      padding: '12px',
                      color: colors.text,
                      fontSize: '13px',
                      minHeight: '130px',
                      resize: 'vertical',
                      outline: 'none',
                      lineHeight: 1.5
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '11px', color: colors.text3 }}>
                    {message.length} characters
                  </div>
                </div>

                {/* Quick Templates */}
                <div>
                  <span style={{ fontSize: '11px', color: colors.text2, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                    Quick Templates
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {templates.map((tpl, i) => (
                      <button
                        key={i}
                        onClick={() => handleApplyTemplate(tpl.title, tpl.body)}
                        style={{
                          background: colors.bg3,
                          border: `1px solid ${colors.border}`,
                          color: colors.text2,
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = colors.text
                          e.currentTarget.style.borderColor = colors.border2
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = colors.text2
                          e.currentTarget.style.borderColor = colors.border
                        }}
                      >
                        {tpl.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Buttons Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', borderTop: `1px solid ${colors.border}`, paddingTop: '16px' }}>
                  <Button variant="ghost" onClick={handleBackStep}>← Back</Button>
                  <Button variant="primary" onClick={handleNextStep}>Preview →</Button>
                </div>
              </div>
            )}

            {/* STEP 3: PREVIEW & SEND */}
            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Summary box */}
                <div style={{
                  background: colors.bg3,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '10px',
                  padding: '14px',
                  fontSize: '12.5px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: colors.text2 }}>Target Recipients:</span>
                    <span style={{ color: colors.text, fontWeight: 600 }}>{recipientCount} clients</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: colors.text2 }}>Selected Channel:</span>
                    <span style={{ color: colors.text, fontWeight: 600, textTransform: 'capitalize' }}>{channel}</span>
                  </div>
                  {channel === 'email' && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: colors.text2 }}>Email Subject:</span>
                      <span style={{ color: colors.text, fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '200px' }}>{subject}</span>
                    </div>
                  )}
                </div>

                {/* Phone mockup or Email mockup */}
                <div>
                  <span style={{ fontSize: '11px', color: colors.text2, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                    Live Preview
                  </span>

                  {channel === 'whatsapp' ? (
                    /* WhatsApp mockup phone */
                    <div style={{
                      background: '#0b141a',
                      border: '6px solid #2d3134',
                      borderRadius: '24px',
                      padding: '14px',
                      maxWidth: '320px',
                      margin: '0 auto',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                      fontFamily: 'Segoe UI, Helvetica Neue, sans-serif'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #222d45', paddingBottom: '8px', marginBottom: '10px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#7b6ef6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#fff' }}>🤖</div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#e9edef' }}>AutoCRM Support</span>
                          <span style={{ fontSize: '8.5px', color: '#8696a0' }}>Online</span>
                        </div>
                      </div>
                      
                      {/* Chat area */}
                      <div style={{ minHeight: '110px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                        <div style={{
                          background: '#005c4b',
                          color: '#e9edef',
                          borderRadius: '8px 8px 0px 8px',
                          padding: '8px 10px',
                          fontSize: '11.5px',
                          lineHeight: 1.4,
                          maxWidth: '85%',
                          alignSelf: 'flex-end',
                          position: 'relative',
                          boxShadow: '0 1px 0.5px rgba(0,0,0,0.13)'
                        }}>
                          <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{message}</p>
                          <span style={{ fontSize: '8px', color: '#8696a0', float: 'right', marginTop: '4px', marginLeft: '6px' }}>
                            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ✓✓
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Email mockup dashboard window */
                    <div style={{
                      background: '#1c2438',
                      border: `1px solid ${colors.border}`,
                      borderRadius: '10px',
                      overflow: 'hidden',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)'
                    }}>
                      {/* Window header */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#111520', padding: '10px 14px', borderBottom: `1px solid ${colors.border}` }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }} />
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }} />
                        <span style={{ fontSize: '10px', color: colors.text3, marginLeft: '12px', fontFamily: 'monospace' }}>Compose Mail Preview</span>
                      </div>
                      
                      {/* Email Header Fields */}
                      <div style={{ borderBottom: `1px solid ${colors.border}`, padding: '10px 14px', fontSize: '11.5px', color: colors.text2 }}>
                        <div><strong>To:</strong> <span style={{ color: colors.text }}>{recipientCount} selected clients</span></div>
                        <div style={{ marginTop: '6px' }}><strong>Subject:</strong> <span style={{ color: colors.text, fontWeight: 500 }}>{subject}</span></div>
                      </div>
                      
                      {/* Email Body */}
                      <div style={{ padding: '14px', minHeight: '100px', fontSize: '12px', color: colors.text, whiteSpace: 'pre-wrap', lineHeight: 1.5, background: '#171d2e' }}>
                        {message}
                      </div>
                    </div>
                  )}
                </div>

                {/* Warning message */}
                <div style={{ fontSize: '11.5px', color: colors.text2, fontStyle: 'italic', textAlign: 'center', marginTop: '4px' }}>
                  ⚠ This will send {recipientCount} messages immediately.
                </div>

                {/* Actions row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `1px solid ${colors.border}`, paddingTop: '16px' }}>
                  <Button variant="ghost" disabled={isSending} onClick={handleBackStep}>← Edit</Button>
                  <Button variant="primary" disabled={isSending} onClick={handleSend}>
                    {isSending ? '🚀 Sending...' : '🚀 Send Now'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Broadcast History */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: colors.text, marginBottom: '16px' }}>
              Broadcast History
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {historyList.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    borderBottom: index < historyList.length - 1 ? `1px solid ${colors.border}` : 'none',
                    paddingBottom: index < historyList.length - 1 ? '14px' : '0'
                  }}
                >
                  <p style={{
                    fontSize: '12.5px',
                    color: colors.text,
                    margin: 0,
                    lineHeight: 1.4,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {item.msg}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                    <span style={{ fontSize: '11px', color: colors.text2 }}>
                      {item.recipients} recipients · <strong style={{ textTransform: 'capitalize' }}>{item.channel}</strong> · {item.date}
                    </span>
                    <Badge label={item.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Global Toast notifications */}
        <Toast
          message={toast.message}
          type={toast.type}
          visible={toast.visible}
          onHide={() => setToast(prev => ({ ...prev, visible: false }))}
        />
      </div>
    </AdminLayout>
  )
}
