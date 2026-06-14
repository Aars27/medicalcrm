import { useState, useMemo, useRef } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'
import { mockPatients } from '../../data/clientMockData'

const MOCK_HISTORY = [
  {
    msg: "Special checkup camp this month! 20% off",
    recipients: 142,
    channel: "whatsapp",
    date: "10 Jun 2025",
    delivered: 139,
    failed: 3
  },
  {
    msg: "New feature: Online appointment booking",
    recipients: 98,
    channel: "email",
    date: "5 Jun 2025",
    delivered: 95,
    failed: 3
  },
  {
    msg: "Happy holidays from Dr. Sharma Clinic!",
    recipients: 142,
    channel: "whatsapp",
    date: "1 Jun 2025",
    delivered: 140,
    failed: 2
  }
]

export default function Broadcast() {
  const [step, setStep] = useState(1)
  
  // Step 1: Recipients
  const [recipOption, setRecipOption] = useState('all') // 'all', 'tag', 'visit'
  const [selectedTags, setSelectedTags] = useState({ regular: true, vip: true, new: true, inactive: true })
  const [visitRange, setVisitRange]     = useState('30') // '30', '60', '90'
  
  // Step 2: Message Compose
  const [channel, setChannel]         = useState('whatsapp') // 'whatsapp', 'email'
  const [subject, setSubject]         = useState('')
  const [message, setMessage]         = useState('')
  const textareaRef = useRef(null)

  // Step 3: Send
  const [scheduleLater, setSchedule] = useState(false)
  const [scheduleTime, setScheduleTime] = useState('')
  const [isSending, setIsSending]     = useState(false)
  const [sentSuccess, setSentSuccess] = useState(false)

  // History state
  const [history, setHistory] = useState(MOCK_HISTORY)

  // Counts from mockPatients
  const totalOptedIn = useMemo(() => mockPatients.filter(p => !p.optedOut).length, [])
  const tagCounts = useMemo(() => {
    const counts = { regular: 0, vip: 0, new: 0, inactive: 0 }
    mockPatients.forEach(p => {
      if (!p.optedOut && counts[p.tag] !== undefined) {
        counts[p.tag]++
      }
    })
    return counts
  }, [])

  // Calculate dynamic selected count
  const recipientCount = useMemo(() => {
    if (recipOption === 'all') {
      return totalOptedIn
    }
    if (recipOption === 'tag') {
      return mockPatients.filter(p => !p.optedOut && selectedTags[p.tag]).length
    }
    if (recipOption === 'visit') {
      // Mock visit calculations:
      // 30 days: Rahul (June 8), Sunita (June 5), Kavita (June 10), Priya (June 1) -> 4
      // 60 days: Manish (May 28), Ajay (May 20, opted out - excluded), plus 30 days -> 5
      // 90 days: Rohit (April 15), plus 60 days -> 6
      if (visitRange === '30') return 4
      if (visitRange === '60') return 5
      return 6
    }
    return 0
  }, [recipOption, selectedTags, visitRange, totalOptedIn])

  // Insert variable helper
  const insertVariable = (variable) => {
    const textarea = textareaRef.current
    if (!textarea) return
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const text = textarea.value
    const before = text.substring(0, start)
    const after  = text.substring(end, text.length)
    const newValue = before + variable + after
    setMessage(newValue)
    
    // Focus back and set cursor position after variable
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + variable.length, start + variable.length)
    }, 0)
  }

  // Pre-fill templates
  const fillTemplate = (text) => {
    setMessage(text)
  }

  const handleNextStep = () => {
    if (step === 1 && recipientCount === 0) {
      alert('Please select at least one recipient.')
      return
    }
    if (step === 2 && !message.trim()) {
      alert('Please compose your message first.')
      return
    }
    setStep(step + 1)
  }

  const handleBackStep = () => {
    setStep(step - 1)
  }

  const handleSendBroadcast = () => {
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setSentSuccess(true)
      
      // Add to history list
      const newBroadcast = {
        msg: message,
        recipients: recipientCount,
        channel: channel,
        date: "Today",
        delivered: recipientCount,
        failed: 0
      }
      setHistory(prev => [newBroadcast, ...prev])

      // Auto-reset after 3s
      setTimeout(() => {
        setStep(1)
        setMessage('')
        setSubject('')
        setSentSuccess(false)
        setSchedule(false)
        setScheduleTime('')
      }, 3000)
    }, 2000)
  }

  return (
    <ClientLayout>
      <style>{`
        @keyframes spinner {
          to { transform: rotate(360deg); }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.5; }
        }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Broadcast</h1>
        <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
          Send bulk messages to your patients
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '20px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN: Wizard Step Cards */}
        <div>
          {/* Step Indicator Panel */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '16px 24px', marginBottom: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
          }}>
            {[
              { num: 1, label: 'Recipients' },
              { num: 2, label: 'Message' },
              { num: 3, label: 'Send' }
            ].map((s, idx, arr) => {
              const isActive = step === s.num
              const isDone   = step > s.num
              return (
                <div key={s.num} style={{ display: 'flex', alignItems: 'center', flex: idx < arr.length - 1 ? 1 : 'none' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '12px', fontWeight: 700,
                      background: isDone ? '#059669' : isActive ? '#6366F1' : '#F1F5F9',
                      color: isDone || isActive ? '#FFFFFF' : '#94A3B8',
                      transition: 'all 0.2s'
                    }}>
                      {isDone ? '✓' : s.num}
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: isActive || isDone ? 600 : 400, color: isActive ? '#6366F1' : isDone ? '#059669' : '#94A3B8' }}>
                      {s.label}
                    </span>
                  </div>
                  {idx < arr.length - 1 && (
                    <div style={{
                      height: '2px', flex: 1, margin: '0 12px 14px 12px',
                      background: isDone ? '#059669' : '#E2E8F0'
                    }} />
                  )}
                </div>
              )
            })}
          </div>

          {/* STEP 1: RECIPIENTS */}
          {step === 1 && (
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '24px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>Select Recipients</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                
                {/* Option 1: All Patients */}
                <div
                  onClick={() => setRecipOption('all')}
                  style={{
                    border: '1.5px solid',
                    borderColor: recipOption === 'all' ? '#6366F1' : '#E2E8F0',
                    background: recipOption === 'all' ? '#EEF2FF' : '#FFFFFF',
                    borderRadius: '10px', padding: '14px 16px', cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>📋 All Patients ({totalOptedIn})</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '3px' }}>Send to all active, opted-in patients</div>
                </div>

                {/* Option 2: By Tag */}
                <div
                  onClick={() => setRecipOption('tag')}
                  style={{
                    border: '1.5px solid',
                    borderColor: recipOption === 'tag' ? '#6366F1' : '#E2E8F0',
                    background: recipOption === 'tag' ? '#EEF2FF' : '#FFFFFF',
                    borderRadius: '10px', padding: '14px 16px', cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>🏷 By Tag</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '3px', marginBottom: recipOption === 'tag' ? '12px' : 0 }}>
                    Select targeted user groups
                  </div>
                  
                  {recipOption === 'tag' && (
                    <div
                      onClick={e => e.stopPropagation()}
                      style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
                        background: '#FFFFFF', padding: '12px', borderRadius: '8px',
                        border: '1px solid #C7D2FE'
                      }}
                    >
                      {['regular', 'vip', 'new', 'inactive'].map(tag => (
                        <label key={tag} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 500, color: '#374151', textTransform: 'capitalize' }}>
                          <input
                            type="checkbox"
                            checked={selectedTags[tag]}
                            onChange={e => setSelectedTags(p => ({ ...p, [tag]: e.target.checked }))}
                            style={{ cursor: 'pointer', accentColor: '#6366F1' }}
                          />
                          {tag} ({tagCounts[tag] || 0})
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Option 3: By Last Visit */}
                <div
                  onClick={() => setRecipOption('visit')}
                  style={{
                    border: '1.5px solid',
                    borderColor: recipOption === 'visit' ? '#6366F1' : '#E2E8F0',
                    background: recipOption === 'visit' ? '#EEF2FF' : '#FFFFFF',
                    borderRadius: '10px', padding: '14px 16px', cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>📅 By Last Visit</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '3px', marginBottom: recipOption === 'visit' ? '12px' : 0 }}>
                    Target patients who haven't visited in a while
                  </div>

                  {recipOption === 'visit' && (
                    <div
                      onClick={e => e.stopPropagation()}
                      style={{
                        background: '#FFFFFF', padding: '12px', borderRadius: '8px',
                        border: '1px solid #C7D2FE', display: 'flex', alignItems: 'center', gap: '10px'
                      }}
                    >
                      <span style={{ fontSize: '12px', color: '#4b5563' }}>Haven't visited in:</span>
                      <select
                        value={visitRange}
                        onChange={e => setVisitRange(e.target.value)}
                        style={{
                          padding: '6px 10px', borderRadius: '6px', border: '1.5px solid #E2E8F0',
                          fontSize: '12px', outline: 'none', background: '#F8F9FC', cursor: 'pointer'
                        }}
                      >
                        <option value="30">30 days</option>
                        <option value="60">60 days</option>
                        <option value="90">90 days</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Option 4: Excluded Info */}
                <div style={{
                  background: '#FFFBEB', border: '1.5px solid #FDE68A',
                  borderRadius: '10px', padding: '12px 14px', display: 'flex', gap: '8px', alignItems: 'center'
                }}>
                  <span style={{ fontSize: '16px' }}>⚠️</span>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#92400E' }}>Opted-out excluded</div>
                    <div style={{ fontSize: '11px', color: '#B45309', marginTop: '2px' }}>
                      Opted-out patients are auto-excluded from all broadcast lists.
                    </div>
                  </div>
                </div>

              </div>

              {/* Step 1 Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '16px' }}>
                <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 500 }}>
                  Recipients selected: <strong style={{ color: '#0F172A' }}>{recipientCount} patients</strong>
                </span>
                <button
                  onClick={handleNextStep}
                  style={{
                    background: '#6366F1', color: '#FFFFFF', border: 'none',
                    borderRadius: '8px', padding: '8px 20px', fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer', transition: 'background 0.15s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                  onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: MESSAGE */}
          {step === 2 && (
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '24px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>Compose Broadcast Message</h2>
              
              {/* Channel Selector */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <div
                  onClick={() => setChannel('whatsapp')}
                  style={{
                    border: '1.5px solid',
                    borderColor: channel === 'whatsapp' ? '#6366F1' : '#E2E8F0',
                    background: channel === 'whatsapp' ? '#EEF2FF' : '#FFFFFF',
                    borderRadius: '10px', padding: '12px', cursor: 'pointer',
                    textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#0F172A',
                    transition: 'all 0.15s'
                  }}
                >
                  📱 WhatsApp
                </div>
                <div
                  onClick={() => setChannel('email')}
                  style={{
                    border: '1.5px solid',
                    borderColor: channel === 'email' ? '#6366F1' : '#E2E8F0',
                    background: channel === 'email' ? '#EEF2FF' : '#FFFFFF',
                    borderRadius: '10px', padding: '12px', cursor: 'pointer',
                    textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#0F172A',
                    transition: 'all 0.15s'
                  }}
                >
                  ✉️ Email
                </div>
              </div>

              {/* Subject (for email only) */}
              {channel === 'email' && (
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    placeholder="Enter email subject..."
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: '8px',
                      border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                      color: '#0F172A', fontSize: '13px', outline: 'none'
                    }}
                  />
                </div>
              )}

              {/* Textarea */}
              <div style={{ position: 'relative' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Message Content *
                </label>
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  maxLength={1024}
                  style={{
                    width: '100%', boxSizing: 'border-box', minHeight: '120px', resize: 'vertical',
                    padding: '12px', borderRadius: '8px', border: '1.5px solid #E2E8F0',
                    background: '#F8F9FC', fontSize: '13px', color: '#0F172A', outline: 'none',
                    fontFamily: 'inherit', lineHeight: '1.5'
                  }}
                />
                <div style={{ fontSize: '10px', color: '#94A3B8', textAlign: 'right', marginTop: '4px' }}>
                  {message.length}/1024
                </div>
              </div>

              {/* Variable Pills */}
              <div style={{ marginTop: '12px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                  Quick Insert Variables:
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['{name}', '{date}', '{time}'].map(v => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => insertVariable(v)}
                      style={{
                        background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE',
                        borderRadius: '6px', padding: '3px 8px', fontSize: '11px', fontWeight: 600,
                        cursor: 'pointer', outline: 'none', transition: 'all 0.1s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#C7D2FE'}
                      onMouseLeave={e => e.currentTarget.style.background = '#EEF2FF'}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Templates Row */}
              <div style={{ marginTop: '14px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                  Quick Templates:
                </span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {[
                    { label: '📢 Special offer', text: 'Special Offer: Get 20% discount on health checkups this week at Dr. Sharma Clinic!' },
                    { label: '🏥 Health camp', text: 'Hello {name}, we are organizing a free health camp this Sunday from 9 AM to 1 PM. Meet our experts!' },
                    { label: '🎉 Greetings', text: 'Namaste {name}, wishing you and your family a very happy and healthy holiday season!' }
                  ].map(tpl => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => fillTemplate(tpl.text)}
                      style={{
                        background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0',
                        borderRadius: '6px', padding: '4px 10px', fontSize: '11px', fontWeight: 500,
                        cursor: 'pointer', outline: 'none', transition: 'all 0.12s'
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
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '16px' }}>
                <button
                  onClick={handleBackStep}
                  style={{
                    background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0',
                    borderRadius: '8px', padding: '8px 16px', fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer', transition: 'all 0.15s'
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={handleNextStep}
                  style={{
                    background: '#6366F1', color: '#FFFFFF', border: 'none',
                    borderRadius: '8px', padding: '8px 20px', fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer', transition: 'background 0.15s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                  onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
                >
                  Preview →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SEND */}
          {step === 3 && (
            <div style={{
              background: '#FFFFFF', border: '1.5px solid #E2E8F0',
              borderRadius: '14px', padding: '24px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>Review & Send</h2>
              
              {/* Summary Box */}
              <div style={{
                background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                borderRadius: '10px', padding: '16px', marginBottom: '20px',
                display: 'flex', flexDirection: 'column', gap: '10px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#64748B' }}>Recipients</span>
                  <strong style={{ color: '#0F172A' }}>{recipientCount} patients</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', alignItems: 'center' }}>
                  <span style={{ color: '#64748B' }}>Channel</span>
                  <span style={{
                    fontSize: '11px', fontWeight: 600, color: '#6366F1',
                    background: '#EEF2FF', padding: '2px 8px', borderRadius: '4px',
                    textTransform: 'uppercase'
                  }}>
                    {channel}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#64748B' }}>Opted-out excluded</span>
                  <strong style={{ color: '#DC2626' }}>{mockPatients.filter(p => p.optedOut).length} patients</strong>
                </div>
              </div>

              {/* Message Phone Mockup Preview */}
              <div style={{
                background: '#1A1A2E', borderRadius: '20px', padding: '16px',
                width: '260px', margin: '0 auto 20px', border: '6px solid #2D3748',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #2D3748', paddingBottom: '8px', marginBottom: '10px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4A5568' }} />
                  <span style={{ fontSize: '11px', color: '#E2E8F0', fontWeight: 600 }}>Dr. Sharma Clinic</span>
                </div>

                <div style={{
                  background: channel === 'whatsapp' ? '#25D366' : '#FFFFFF',
                  color: channel === 'whatsapp' ? '#FFFFFF' : '#0F172A',
                  borderRadius: '12px 12px 2px 12px', padding: '10px 12px',
                  fontSize: '11px', maxWidth: '200px', marginLeft: 'auto',
                  lineHeight: '1.4', wordBreak: 'break-word',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {channel === 'email' && subject && (
                    <div style={{ fontWeight: 700, borderBottom: '1px solid #E2E8F0', pb: 4, mb: 4 }}>
                      Sub: {subject}
                    </div>
                  )}
                  {message.replace('{name}', 'Rahul')}
                </div>
                
                <div style={{ textAlign: 'right', fontSize: '9px', color: '#94A3B8', marginTop: '4px' }}>
                  ✓✓ Delivered
                </div>
              </div>

              {/* Warning Text */}
              <div style={{ fontSize: '12px', color: '#94A3B8', textAlign: 'center', marginBottom: '16px' }}>
                ⚠️ This will send <strong style={{ color: '#0F172A' }}>{recipientCount} messages</strong> immediately
              </div>

              {/* Schedule Box */}
              <div style={{
                border: '1.5px solid #E2E8F0', borderRadius: '10px',
                padding: '12px 16px', marginBottom: '20px'
              }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                  <input
                    type="checkbox"
                    checked={scheduleLater}
                    onChange={e => setSchedule(e.target.checked)}
                    style={{ cursor: 'pointer', accentColor: '#6366F1' }}
                  />
                  Schedule for later
                </label>
                {scheduleLater && (
                  <input
                    type="datetime-local"
                    value={scheduleTime}
                    onChange={e => setScheduleTime(e.target.value)}
                    style={{
                      width: '100%', boxSizing: 'border-box', marginTop: '10px', padding: '8px 10px',
                      borderRadius: '6px', border: '1.5px solid #E2E8F0',
                      fontSize: '12px', outline: 'none'
                    }}
                  />
                )}
              </div>

              {/* Success Result Panel */}
              {sentSuccess && (
                <div style={{
                  background: '#F0FDF4', border: '1.5px solid #BBF7D0',
                  borderRadius: '10px', padding: '14px', marginBottom: '16px',
                  color: '#059669', textAlign: 'center', animation: 'fadeUp 0.2s ease-out'
                }}>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>✓ Broadcast sent successfully!</div>
                  <div style={{ fontSize: '11px', marginTop: '2px' }}>{recipientCount} patients will receive your message</div>
                </div>
              )}

              {/* Step 3 Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '16px' }}>
                <button
                  onClick={handleBackStep}
                  disabled={isSending || sentSuccess}
                  style={{
                    background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0',
                    borderRadius: '8px', padding: '8px 16px', fontSize: '13px', fontWeight: 600,
                    cursor: isSending || sentSuccess ? 'not-allowed' : 'pointer', opacity: isSending || sentSuccess ? 0.5 : 1
                  }}
                >
                  ← Edit Message
                </button>
                <button
                  onClick={handleSendBroadcast}
                  disabled={isSending || sentSuccess}
                  style={{
                    background: '#6366F1', color: '#FFFFFF', border: 'none',
                    borderRadius: '8px', padding: '10px 24px', fontSize: '13px', fontWeight: 600,
                    cursor: isSending || sentSuccess ? 'not-allowed' : 'pointer',
                    transition: 'background 0.15s', display: 'flex', alignItems: 'center', gap: '8px'
                  }}
                >
                  {isSending ? (
                    <>
                      <span style={{
                        width: '12px', height: '12px', border: '2px solid #FFFFFF',
                        borderTopColor: 'transparent', borderRadius: '50%',
                        animation: 'spinner 0.6s linear infinite'
                      }} />
                      Sending...
                    </>
                  ) : '🚀 Send Broadcast'}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Broadcast History */}
        <div style={{
          background: '#FFFFFF', border: '1.5px solid #E2E8F0',
          borderRadius: '14px', padding: '20px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
        }}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0', borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
            Recent Broadcasts
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {history.map((h, idx) => (
              <div
                key={idx}
                style={{
                  background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                  borderRadius: '10px', padding: '14px'
                }}
              >
                <div style={{
                  fontSize: '12px', fontWeight: 700, color: '#0F172A',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                }}>
                  {h.msg}
                </div>
                
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '6px' }}>
                  <span style={{
                    fontSize: '9px', fontWeight: 600, color: h.channel === 'whatsapp' ? '#059669' : '#2563EB',
                    background: h.channel === 'whatsapp' ? '#F0FDF4' : '#EFF6FF',
                    padding: '1px 5px', borderRadius: '4px', textTransform: 'capitalize'
                  }}>
                    {h.channel}
                  </span>
                  <span style={{ fontSize: '11px', color: '#94A3B8' }}>• {h.date}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', fontSize: '11px' }}>
                  <span style={{ color: '#059669', fontWeight: 600 }}>✓ {h.delivered} delivered</span>
                  {h.failed > 0 && (
                    <span style={{ color: '#DC2626', fontWeight: 600, marginLeft: '12px' }}>✗ {h.failed} failed</span>
                  )}
                  <span style={{ color: '#94A3B8', marginLeft: 'auto' }}>{h.recipients} total</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </ClientLayout>
  )
}
