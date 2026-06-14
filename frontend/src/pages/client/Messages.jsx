import { useState, useMemo, useRef } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'
import { mockPatients, mockMessages } from '../../data/clientMockData'

const TEMPLATES = [
  {
    name: "Appointment Reminder",
    preview: "Namaste {name}, kal {time} baje aapka appointment hai. Kripya samay par aayen.",
    category: "reminder",
    color: "#6366F1",
    icon: "⏰"
  },
  {
    name: "Appointment Confirmed",
    preview: "Namaste {name}, aapka appointment confirm ho gaya. Milte hain!",
    category: "reminder",
    color: "#6366F1",
    icon: "✅"
  },
  {
    name: "Follow-up Message",
    preview: "Namaste {name}, aapki last visit {date} ko thi. Follow-up lena chahenge?",
    category: "followup",
    color: "#0D9488",
    icon: "🩺"
  },
  {
    name: "Birthday Wish",
    preview: "Happy Birthday {name}! 🎂 Dr. Sharma Clinic ki taraf se badhai!",
    category: "birthday",
    color: "#D97706",
    icon: "🎂"
  },
  {
    name: "Health Tip",
    preview: "Namaste {name}, aaj ka health tip: Paani zyada piyen, sehatmand rahein!",
    category: "general",
    color: "#059669",
    icon: "💡"
  },
  {
    name: "Offer / Promotion",
    preview: "Namaste {name}, is mahine special checkup camp hai. 20% discount!",
    category: "offer",
    color: "#DC2626",
    icon: "🎁"
  }
]

const INITIAL_FAQS = [
  {
    id: 1,
    q: "What are your clinic timings?",
    a: "We are open Monday to Saturday, 9 AM to 6 PM. Sunday closed.",
    category: "Timings",
    active: true
  },
  {
    id: 2,
    q: "How do I book an appointment?",
    a: "You can book by calling us or replying to this message with BOOK.",
    category: "Appointments",
    active: true
  },
  {
    id: 3,
    q: "What is the consultation fee?",
    a: "Consultation fee is ₹500 for general checkup.",
    category: "Fees",
    active: true
  },
  {
    id: 4,
    q: "Where is the clinic located?",
    a: "We are located at 123 Hazratganj, Lucknow. Near State Bank.",
    category: "Location",
    active: true
  },
  {
    id: 5,
    q: "Do you accept health insurance?",
    a: "Yes, we accept major health insurance plans.",
    category: "General",
    active: false
  },
  {
    id: 6,
    q: "What services do you offer?",
    a: "We offer general checkup, diabetes management, BP monitoring, and more.",
    category: "Services",
    active: true
  }
]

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

export default function Messages() {
  const [selectedTpl, setSelectedTpl] = useState(TEMPLATES[0])
  const [patientId, setPatientId]     = useState('')
  const [phone, setPhone]             = useState('')
  const [varName, setVarName]         = useState('')
  const [varTime, setVarTime]         = useState('10:00 AM')
  const [varDate, setVarDate]         = useState('2025-06-15')
  
  const [logs, setLogs]               = useState(mockMessages)
  const [logFilter, setLogFilter]     = useState('All')
  const [chatbotActive, setChatbot]   = useState(true)
  const [toast, setToast]             = useState({ msg: '', visible: false })

  // New Slot Availability System State
  const [workFrom, setWorkFrom]       = useState('09:00')
  const [workTo, setWorkTo]           = useState('18:00')
  const [slotDuration, setSlotDuration] = useState('30')
  const [breakFrom, setBreakFrom]     = useState('13:00')
  const [breakTo, setBreakTo]         = useState('14:00')
  const [activeDays, setActiveDays]   = useState({
    Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: true, Sun: false
  })
  const [allowManualBooking, setAllowManualBooking] = useState(true)
  const [checkSlots, setCheckSlots]   = useState(false)

  const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "14:00", "14:30", "15:00", "16:00"]
  const bookedSlots = ["10:00", "10:30"]

  // FAQ modal state
  const [showFaqModal, setShowFaqModal] = useState(false)
  const [faqs, setFaqs]                 = useState(INITIAL_FAQS)
  const [newFaqQ, setNewFaqQ]           = useState('')
  const [newFaqA, setNewFaqA]           = useState('')
  const [newFaqCat, setNewFaqCat]       = useState('General')
  
  const [editFaqId, setEditFaqId]       = useState(null)
  const [editFaqQ, setEditFaqQ]         = useState('')
  const [editFaqA, setEditFaqA]         = useState('')
  const [editFaqCat, setEditFaqCat]     = useState('General')

  const showToast = (msg) => {
    setToast({ msg, visible: true })
    setTimeout(() => setToast(p => ({ ...p, visible: false })), 3000)
  }

  // Handle patient dropdown change
  const handleSelectPatient = (id) => {
    setPatientId(id)
    if (!id) {
      setPhone('')
      setVarName('')
      return
    }
    const patient = mockPatients.find(p => p.id === parseInt(id))
    if (patient) {
      setPhone(patient.phone)
      setVarName(patient.name)
      if (patient.lastVisit) {
        setVarDate(patient.lastVisit)
      }
    }
  }

  // Computed preview string
  const dynamicPreview = useMemo(() => {
    if (!selectedTpl) return ''
    let text = selectedTpl.preview
    text = text.replace('{name}', varName || '[Patient Name]')
    text = text.replace('{time}', varTime || '[Time]')
    text = text.replace('{date}', varDate || '[Date]')
    return text
  }, [selectedTpl, varName, varTime, varDate])

  const handleSend = (e) => {
    e.preventDefault()
    if (!phone.trim()) {
      showToast('Please enter a phone number')
      return
    }
    const targetName = varName || 'Manual Entry'
    
    // Add to logs
    const newLog = {
      id: Date.now(),
      patient: targetName,
      phone: phone,
      type: 'whatsapp',
      template: selectedTpl.name,
      status: 'delivered',
      sentAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    }
    setLogs(prev => [newLog, ...prev])
    showToast(`✓ Message sent to ${targetName}!`)
  }

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    if (logFilter === 'All') return logs
    if (logFilter === 'WhatsApp') return logs.filter(l => l.type === 'whatsapp')
    if (logFilter === 'Email') return logs.filter(l => l.type === 'email')
    return logs
  }, [logs, logFilter])

  // FAQ manager helpers
  const handleToggleFaq = (id) => {
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, active: !f.active } : f))
    showToast('FAQ status updated')
  }

  const handleDeleteFaq = (id) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      setFaqs(prev => prev.filter(f => f.id !== id))
      showToast('FAQ deleted')
    }
  }

  const handleAddFaq = (e) => {
    e.preventDefault()
    if (!newFaqQ.trim() || !newFaqA.trim()) {
      alert('Please fill out both Question and Answer fields')
      return
    }
    const newF = {
      id: Date.now(),
      q: newFaqQ,
      a: newFaqA,
      category: newFaqCat,
      active: true
    }
    setFaqs(prev => [...prev, newF])
    setNewFaqQ('')
    setNewFaqA('')
    setNewFaqCat('General')
    showToast('✓ FAQ added successfully')
  }

  const handleSaveEditFaq = (id) => {
    if (!editFaqQ.trim() || !editFaqA.trim()) {
      alert('Question and Answer cannot be empty')
      return
    }
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, q: editFaqQ, a: editFaqA, category: editFaqCat } : f))
    setEditFaqId(null)
    showToast('✓ FAQ updated successfully')
  }

  return (
    <ClientLayout>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Messages</h1>
        <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
          Manage your WhatsApp notification templates and check outbound logs.
        </p>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '20px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN: WhatsApp Templates, Send Form, & Slots Availability */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Templates Card */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '0 0 4px 0' }}>WhatsApp Templates</h2>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 16px 0' }}>Click a template to send</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {TEMPLATES.map(tpl => {
                const isSelected = selectedTpl.name === tpl.name
                return (
                  <div
                    key={tpl.name}
                    onClick={() => {
                      setSelectedTpl(tpl)
                    }}
                    style={{
                      background: isSelected ? '#EEF2FF' : '#F8F9FC',
                      border: `1.5px solid ${isSelected ? '#6366F1' : '#E2E8F0'}`,
                      borderRadius: '10px', padding: '14px', cursor: 'pointer',
                      display: 'flex', gap: '12px', transition: 'all 0.15s'
                    }}
                  >
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: `${tpl.color}15`, color: tpl.color,
                      fontSize: '16px', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      {tpl.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{tpl.name}</span>
                        <span style={{
                          fontSize: '10px', fontWeight: 600, color: tpl.color,
                          background: `${tpl.color}10`, padding: '2px 6px',
                          borderRadius: '4px', textTransform: 'capitalize'
                        }}>{tpl.category}</span>
                      </div>
                      <div style={{
                        fontSize: '11px', color: '#64748B', marginTop: '4px',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                      }}>
                        {tpl.preview}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Send Form (Always showing context of selected template) */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #C7D2FE',
            borderRadius: '12px', padding: '16px',
            boxShadow: '0 4px 12px rgba(99,102,241,0.04)'
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0', borderBottom: '1px solid #EEF2FF', paddingBottom: '10px' }}>
              Send: {selectedTpl.name}
            </h3>

            <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Patient Selection Dropdown */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Select Patient
                </label>
                <select
                  value={patientId}
                  onChange={e => handleSelectPatient(e.target.value)}
                  style={{
                    width: '100%', padding: '9px 12px', borderRadius: '8px',
                    border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                    color: '#0F172A', fontSize: '13px', outline: 'none', cursor: 'pointer'
                  }}
                >
                  <option value="">-- Manual Entry / Select Patient --</option>
                  {mockPatients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                  ))}
                </select>
              </div>

              {/* Phone Input */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Phone Number *
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Enter phone manually..."
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: '8px',
                    border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                    color: '#0F172A', fontSize: '13px', outline: 'none'
                  }}
                />
              </div>

              {/* Variable Fields based on templates */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {selectedTpl.preview.includes('{name}') && (
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Patient Name
                    </label>
                    <input
                      type="text"
                      value={varName}
                      onChange={e => setVarName(e.target.value)}
                      placeholder="e.g. Rahul"
                      style={{
                        width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: '8px',
                        border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                        color: '#0F172A', fontSize: '13px', outline: 'none'
                      }}
                    />
                  </div>
                )}

                {selectedTpl.preview.includes('{time}') && (
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Appointment Time
                    </label>
                    <input
                      type="text"
                      value={varTime}
                      onChange={e => setVarTime(e.target.value)}
                      placeholder="e.g. 10:00 AM"
                      style={{
                        width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: '8px',
                        border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                        color: '#0F172A', fontSize: '13px', outline: 'none'
                      }}
                    />
                  </div>
                )}

                {selectedTpl.preview.includes('{date}') && (
                  <div style={{ gridColumn: selectedTpl.preview.includes('{name}') ? 'span 1' : 'span 2' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Date
                    </label>
                    <input
                      type="text"
                      value={varDate}
                      onChange={e => setVarDate(e.target.value)}
                      placeholder="e.g. 2025-06-15"
                      style={{
                        width: '100%', boxSizing: 'border-box', padding: '9px 12px', borderRadius: '8px',
                        border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                        color: '#0F172A', fontSize: '13px', outline: 'none'
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Slot Availability Check (In Send Form) */}
              {selectedTpl.preview.includes('{time}') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '4px 0' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px', color: '#374151' }}>
                    <input
                      type="checkbox"
                      checked={checkSlots}
                      onChange={e => setCheckSlots(e.target.checked)}
                      style={{ accentColor: '#6366F1', cursor: 'pointer' }}
                    />
                    Check available slots before sending
                  </label>
                  
                  {checkSlots && (
                    <div style={{
                      background: '#F8F9FC', border: '1px solid #E2E8F0',
                      borderRadius: '8px', padding: '10px 12px',
                      animation: 'fadeUp 0.15s ease-out'
                    }}>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748B', marginBottom: '6px' }}>
                        Available today:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {timeSlots.map(slot => {
                          const isBooked = bookedSlots.includes(slot)
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => {
                                setVarTime(slot)
                                showToast(`Time set to ${slot}`)
                              }}
                              style={{
                                padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600,
                                background: isBooked ? '#F1F5F9' : '#EEF2FF',
                                color: isBooked ? '#94A3B8' : '#6366F1',
                                border: `1.5px solid ${isBooked ? '#CBD5E1' : '#C7D2FE'}`,
                                textDecoration: isBooked ? 'line-through' : 'none',
                                cursor: isBooked ? 'not-allowed' : 'pointer'
                              }}
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Message Preview Box */}
              <div style={{ marginTop: '4px' }}>
                <span style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>
                  Preview:
                </span>
                <div style={{
                  background: '#F0FDF4', border: '1px solid #BBF7D0',
                  borderRadius: '8px', padding: '12px',
                  fontSize: '12px', color: '#0F172A', lineHeight: '1.5',
                  wordBreak: 'break-word'
                }}>
                  {dynamicPreview}
                </div>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                style={{
                  width: '100%', background: '#6366F1', color: '#FFFFFF',
                  border: 'none', borderRadius: '8px', padding: '11px',
                  fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  transition: 'background 0.15s', marginTop: '6px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >
                Send WhatsApp →
              </button>
            </form>
          </div>

          {/* Appointment Slots Card */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '20px', marginTop: '4px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Available Slots</h2>
            <p style={{ fontSize: '12px', color: '#64748B', margin: '4px 0 16px 0' }}>
              Chatbot uses these slots for auto-booking
            </p>
            <div style={{ borderBottom: '1px solid #F1F5F9', marginBottom: '16px' }} />

            {/* Working Hours */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#374151', marginBottom: '16px', flexWrap: 'wrap' }}>
              <span>🕐 Working hours:</span>
              <input
                type="time"
                value={workFrom}
                onChange={e => setWorkFrom(e.target.value)}
                style={{
                  padding: '5px 8px', borderRadius: '6px', border: '1.5px solid #E2E8F0',
                  fontSize: '12px', outline: 'none', background: '#F8F9FC'
                }}
              />
              <span>to</span>
              <input
                type="time"
                value={workTo}
                onChange={e => setWorkTo(e.target.value)}
                style={{
                  padding: '5px 8px', borderRadius: '6px', border: '1.5px solid #E2E8F0',
                  fontSize: '12px', outline: 'none', background: '#F8F9FC'
                }}
              />
              <button
                type="button"
                onClick={() => showToast('✓ Working hours updated')}
                style={{
                  background: '#6366F1', color: '#FFFFFF', border: 'none',
                  borderRadius: '6px', padding: '6px 12px', fontSize: '11px', fontWeight: 600,
                  cursor: 'pointer', transition: 'background 0.12s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >
                Save
              </button>
            </div>

            {/* Slot Duration & Break Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Each slot:
                </label>
                <select
                  value={slotDuration}
                  onChange={e => setSlotDuration(e.target.value)}
                  style={{
                    width: '100%', padding: '7px 10px', borderRadius: '8px',
                    border: '1.5px solid #E2E8F0', background: '#F8F9FC',
                    fontSize: '12px', outline: 'none', cursor: 'pointer'
                  }}
                >
                  <option value="15">15 min</option>
                  <option value="20">20 min</option>
                  <option value="30">30 min</option>
                  <option value="45">45 min</option>
                  <option value="60">60 min</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                  Lunch break:
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    type="time"
                    value={breakFrom}
                    onChange={e => setBreakFrom(e.target.value)}
                    style={{
                      width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1.5px solid #E2E8F0',
                      fontSize: '12px', outline: 'none', background: '#F8F9FC'
                    }}
                  />
                  <span style={{ fontSize: '12px', color: '#64748B' }}>to</span>
                  <input
                    type="time"
                    value={breakTo}
                    onChange={e => setBreakTo(e.target.value)}
                    style={{
                      width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1.5px solid #E2E8F0',
                      fontSize: '12px', outline: 'none', background: '#F8F9FC'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Days Active */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '8px' }}>
                Working days:
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                  const isActive = activeDays[day]
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setActiveDays(p => ({ ...p, [day]: !p[day] }))}
                      style={{
                        padding: '6px 12.5px', borderRadius: '6px', fontSize: '12px', fontWeight: 600,
                        cursor: 'pointer', outline: 'none', transition: 'all 0.12s',
                        background: isActive ? '#6366F1' : '#F1F5F9',
                        color: isActive ? '#FFFFFF' : '#64748B',
                        border: 'none'
                      }}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Slot Preview */}
            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F172A', marginBottom: '8px' }}>
                Today's slots (Jun 14)
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {timeSlots.map(slot => {
                  const isBooked = bookedSlots.includes(slot)
                  return (
                    <span
                      key={slot}
                      style={{
                        padding: '5px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 500,
                        background: isBooked ? '#FEF2F2' : '#F0FDF4',
                        color: isBooked ? '#DC2626' : '#059669',
                        border: `1.5px solid ${isBooked ? '#FECACA' : '#BBF7D0'}`,
                        textDecoration: isBooked ? 'line-through' : 'none',
                        display: 'inline-block'
                      }}
                    >
                      {slot}{isBooked && ' ✓'}
                    </span>
                  )
                })}
              </div>
              
              <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '8px' }}>
                10:00 and 10:30 are booked today
              </div>
            </div>

            {/* Manual Booking Toggle */}
            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '14px', marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Allow manual booking requests</div>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                  Patients can request any time, you confirm manually
                </div>
              </div>
              <Toggle on={allowManualBooking} onToggle={() => setAllowManualBooking(!allowManualBooking)} />
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Message Logs, Chatbot Manager, Auto-Reply Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Message Logs Card */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>Message Logs</h2>
            
            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px' }}>
              {['All', 'WhatsApp', 'Email'].map(t => {
                const active = logFilter === t
                return (
                  <button
                    key={t}
                    onClick={() => setLogFilter(t)}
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

            {/* Logs List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
              {filteredLogs.map(item => (
                <div
                  key={item.id}
                  style={{
                    background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                    borderRadius: '8px', padding: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: '50%',
                        background: item.type === 'email' ? '#EFF6FF' : '#F0FDF4',
                        color: item.type === 'email' ? '#3B82F6' : '#22C55E',
                        fontSize: '12px', display: 'flex',
                        alignItems: 'center', justifyContent: 'center'
                      }}>
                        {item.type === 'email' ? '✉️' : '💬'}
                      </div>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{item.patient}</span>
                    </div>
                    <span style={{ fontSize: '10px', color: '#94A3B8' }}>{item.sentAt}</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                    <span style={{ fontSize: '12px', color: '#64748B' }}>{item.template}</span>
                    <span style={{
                      fontSize: '9px', fontWeight: 600, color: '#059669',
                      background: '#F0FDF4', padding: '1px 5px',
                      borderRadius: '4px', border: '1px solid #BBF7D0'
                    }}>Delivered</span>
                  </div>
                  
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                    {item.phone}
                  </div>
                </div>
              ))}
              {filteredLogs.length === 0 && (
                <div style={{ textAlign: 'center', padding: '24px', color: '#94A3B8', fontSize: '12px' }}>
                  No messages found.
                </div>
              )}
            </div>
          </div>

          {/* Chatbot & Auto-Reply Card */}
          <div style={{
            background: '#FFFFFF', border: '1.5px solid #E2E8F0',
            borderRadius: '14px', padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Chatbot & Auto-Reply</span>
              <Toggle on={chatbotActive} onToggle={() => setChatbot(!chatbotActive)} />
            </div>
            
            <div style={{ borderBottom: '1px solid #F1F5F9', marginBottom: '16px' }} />

            {chatbotActive ? (
              <div style={{ animation: 'fadeUp 0.2s ease-out' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                  <span style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: '#059669', display: 'inline-block',
                    animation: 'pulse 1.5s infinite ease-in-out'
                  }} />
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#059669' }}>
                    Active — responding 24/7
                  </span>
                </div>

                {/* Mini Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', textAlign: 'center', marginBottom: '14px' }}>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#6366F1' }}>48</div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>queries today</div>
                  </div>
                  <div style={{ borderLeft: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#6366F1' }}>156</div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>this week</div>
                  </div>
                  <div style={{ borderLeft: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#6366F1' }}>98%</div>
                    <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>response rate</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    // Populate initial edit state to prevent undefined errors
                    setNewFaqQ('')
                    setNewFaqA('')
                    setNewFaqCat('General')
                    setEditFaqId(null)
                    setShowFaqModal(true)
                  }}
                  style={{
                    width: '100%', background: '#EEF2FF', color: '#6366F1',
                    border: '1px solid #C7D2FE', borderRadius: '8px', padding: '7px 14px',
                    fontSize: '12px', fontWeight: 600, cursor: 'pointer',
                    transition: 'all 0.15s', marginTop: '12px', display: 'block', textAlign: 'center'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#C7D2FE'}
                  onMouseLeave={e => e.currentTarget.style.background = '#EEF2FF'}
                >
                  Manage FAQs →
                </button>
              </div>
            ) : (
              <div style={{ animation: 'fadeUp 0.2s ease-out' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: '#94A3B8', display: 'inline-block'
                  }} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#94A3B8' }}>Chatbot disabled</span>
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '6px' }}>
                  Enable to auto-reply patient messages
                </div>
              </div>
            )}
          </div>

          {/* How Chatbot Works Card */}
          <div style={{
            background: '#EEF2FF', border: '1.5px solid #C7D2FE',
            borderRadius: '14px', padding: '16px',
            boxShadow: '0 1px 4px rgba(99,102,241,0.04)'
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#6366F1', margin: '0 0 12px 0' }}>
              Auto-reply flow
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Message 1 */}
              <div>
                <div style={{
                  background: '#FFFFFF', border: '1.5px solid #E2E8F0',
                  borderRadius: '10px 10px 10px 2px', padding: '8px 12px',
                  fontSize: '12px', color: '#0F172A', maxWidth: '200px',
                  lineHeight: '1.4'
                }}>
                  What are your timings?
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginLeft: '4px' }}>10:30 AM</div>
              </div>

              {/* Message 2 */}
              <div>
                <div style={{
                  background: '#6366F1', color: '#FFFFFF',
                  borderRadius: '10px 10px 2px 10px', padding: '8px 12px',
                  fontSize: '12px', maxWidth: '200px', marginLeft: 'auto',
                  lineHeight: '1.4'
                }}>
                  We are open Mon-Sat, 9 AM to 6 PM 🕐
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginRight: '4px', textAlign: 'right' }}>10:30 AM</div>
              </div>

              {/* Message 3 */}
              <div>
                <div style={{
                  background: '#FFFFFF', border: '1.5px solid #E2E8F0',
                  borderRadius: '10px 10px 10px 2px', padding: '8px 12px',
                  fontSize: '12px', color: '#0F172A', maxWidth: '200px',
                  lineHeight: '1.4'
                }}>
                  Book appointment kal ke liye
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginLeft: '4px' }}>10:31 AM</div>
              </div>

              {/* Message 4 */}
              <div>
                <div style={{
                  background: '#6366F1', color: '#FFFFFF',
                  borderRadius: '10px 10px 2px 10px', padding: '8px 12px',
                  fontSize: '12px', maxWidth: '200px', marginLeft: 'auto',
                  lineHeight: '1.4'
                }}>
                  Sure! Available slots: 10:00 AM, 11:00 AM, 2:00 PM. Reply with your preferred time ✅
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginRight: '4px', textAlign: 'right' }}>10:31 AM</div>
              </div>

              {/* Message 5 */}
              <div>
                <div style={{
                  background: '#FFFFFF', border: '1.5px solid #E2E8F0',
                  borderRadius: '10px 10px 10px 2px', padding: '8px 12px',
                  fontSize: '12px', color: '#0F172A', maxWidth: '200px',
                  lineHeight: '1.4'
                }}>
                  11 AM
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginLeft: '4px' }}>10:32 AM</div>
              </div>

              {/* Message 6 */}
              <div>
                <div style={{
                  background: '#6366F1', color: '#FFFFFF',
                  borderRadius: '10px 10px 2px 10px', padding: '8px 12px',
                  fontSize: '12px', maxWidth: '200px', marginLeft: 'auto',
                  lineHeight: '1.4'
                }}>
                  ✅ Appointment booked for tomorrow 11:00 AM! You'll receive a reminder tonight.
                </div>
                <div style={{ fontSize: '9px', color: '#94A3B8', marginTop: '3px', marginRight: '4px', textAlign: 'right' }}>10:32 AM</div>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: '#6366F1', fontWeight: 600, textAlign: 'center', marginTop: '12px' }}>
              Powered by AutoCRM Chatbot
            </div>
          </div>

        </div>

      </div>

      {/* FAQ MANAGER MODAL */}
      {showFaqModal && (
        <>
          <div
            onClick={() => setShowFaqModal(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.3)', zIndex: 90 }}
          />
          <div style={{
            position: 'fixed', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'min(680px, 94vw)', maxHeight: '85vh',
            background: '#FFFFFF', borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            zIndex: 100, display: 'flex', flexDirection: 'column',
            overflow: 'hidden', animation: 'fadeUp 0.22s ease-out'
          }}>
            
            {/* Modal Header */}
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', padding: '20px 24px',
              borderBottom: '1px solid #E2E8F0'
            }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Chatbot FAQ Manager</h2>
                <p style={{ fontSize: '12px', color: '#64748B', margin: '4px 0 0 0' }}>Add questions your patients commonly ask</p>
              </div>
              <button
                onClick={() => setShowFaqModal(false)}
                style={{
                  border: 'none', background: 'transparent', fontSize: '18px',
                  cursor: 'pointer', color: '#94A3B8', fontWeight: 'bold'
                }}
              >✕</button>
            </div>

            {/* Modal Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
              
              {/* Add FAQ Form */}
              <div style={{
                background: '#F8F9FC', border: '1.5px solid #E2E8F0',
                borderRadius: '12px', padding: '16px', marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#6366F1', margin: '0 0 12px 0' }}>Add New FAQ</h3>
                <form onSubmit={handleAddFaq} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#4b5563', marginBottom: '4px' }}>Question</label>
                    <input
                      type="text"
                      placeholder="e.g. What are your clinic timings?"
                      value={newFaqQ}
                      onChange={e => setNewFaqQ(e.target.value)}
                      style={inputStyle(false)}
                    />
                  </div>
                  
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#4b5563', marginBottom: '4px' }}>Answer</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. We are open Monday to Saturday, 9 AM to 6 PM"
                      value={newFaqA}
                      onChange={e => setNewFaqA(e.target.value)}
                      style={{ ...inputStyle(false), resize: 'vertical' }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#4b5563', marginBottom: '4px' }}>Category</label>
                      <select
                        value={newFaqCat}
                        onChange={e => setNewFaqCat(e.target.value)}
                        style={{
                          width: '100%', padding: '8px 10px', borderRadius: '8px',
                          border: '1.5px solid #E2E8F0', background: '#FFFFFF',
                          fontSize: '12px', outline: 'none', cursor: 'pointer'
                        }}
                      >
                        {['Timings', 'Appointments', 'Fees', 'Location', 'Services', 'General'].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      style={{
                        background: '#6366F1', color: '#FFFFFF', border: 'none',
                        borderRadius: '8px', padding: '8px 20px', fontSize: '12px', fontWeight: 600,
                        cursor: 'pointer', transition: 'background 0.12s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                      onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
                    >
                      Add FAQ
                    </button>
                  </div>
                </form>
              </div>

              {/* FAQs List */}
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '0 0 12px 0' }}>
                  Your FAQs ({faqs.length})
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {faqs.map(faq => {
                    const isEditing = editFaqId === faq.id
                    const catColors = {
                      Timings:      { bg: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE' },
                      Appointments: { bg: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE' },
                      Fees:         { bg: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
                      Location:     { bg: '#F0FDFA', color: '#0D9488', border: '1px solid #99F6E4' },
                      Services:     { bg: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' },
                      General:      { bg: '#F1F5F9', color: '#64748B', border: '1px solid #CBD5E1' }
                    }
                    const cc = catColors[faq.category] ?? catColors.General

                    return (
                      <div
                        key={faq.id}
                        style={{
                          background: '#FFFFFF', border: '1.5px solid #E2E8F0',
                          borderRadius: '10px', padding: '14px 16px',
                          opacity: faq.active ? 1 : 0.72,
                          transition: 'opacity 0.2s'
                        }}
                      >
                        {isEditing ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input
                              type="text"
                              value={editFaqQ}
                              onChange={e => setEditFaqQ(e.target.value)}
                              style={inputStyle(true)}
                            />
                            <textarea
                              rows={2}
                              value={editFaqA}
                              onChange={e => setEditFaqA(e.target.value)}
                              style={{ ...inputStyle(true), resize: 'vertical' }}
                            />
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <select
                                value={editFaqCat}
                                onChange={e => setEditFaqCat(e.target.value)}
                                style={{
                                  padding: '6px 10px', borderRadius: '6px',
                                  border: '1.5px solid #E2E8F0', background: '#FFFFFF',
                                  fontSize: '11px', outline: 'none', cursor: 'pointer'
                                }}
                              >
                                {['Timings', 'Appointments', 'Fees', 'Location', 'Services', 'General'].map(c => (
                                  <option key={c} value={c}>{c}</option>
                                ))}
                              </select>
                              <button
                                type="button"
                                onClick={() => handleSaveEditFaq(faq.id)}
                                style={{
                                  background: '#6366F1', color: '#FFFFFF', border: 'none',
                                  borderRadius: '6px', padding: '5px 12px', fontSize: '11px', fontWeight: 600,
                                  cursor: 'pointer'
                                }}
                              >Save</button>
                              <button
                                type="button"
                                onClick={() => setEditFaqId(null)}
                                style={{
                                  background: 'transparent', color: '#64748B', border: '1px solid #E2E8F0',
                                  borderRadius: '6px', padding: '4px 12px', fontSize: '11px', fontWeight: 600,
                                  cursor: 'pointer'
                                }}
                              >Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            {/* Display Mode Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0 }}>
                                <span style={{
                                  fontSize: '9px', fontWeight: 700, padding: '2px 6px',
                                  borderRadius: '4px', background: cc.bg, color: cc.color, border: cc.border,
                                  flexShrink: 0
                                }}>
                                  {faq.category}
                                </span>
                                <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', marginLeft: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {faq.q}
                                </span>
                              </div>
                              
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '12px' }}>
                                <Toggle on={faq.active} onToggle={() => handleToggleFaq(faq.id)} />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditFaqId(faq.id)
                                    setEditFaqQ(faq.q)
                                    setEditFaqA(faq.a)
                                    setEditFaqCat(faq.category)
                                  }}
                                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                                >
                                  ✏️
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteFaq(faq.id)}
                                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                                >
                                  🗑️
                                </button>
                              </div>
                            </div>
                            
                            {/* Display Mode Answer */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                              <div style={{ fontSize: '12px', color: '#64748B', lineHeight: '1.4' }}>
                                {faq.a}
                              </div>
                              {!faq.active && (
                                <span style={{
                                  fontSize: '9px', fontWeight: 600, color: '#64748B',
                                  background: '#F1F5F9', border: '1px solid #CBD5E1',
                                  padding: '1px 5px', borderRadius: '4px', marginLeft: '8px', flexShrink: 0
                                }}>
                                  Disabled
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                  {faqs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '32px', color: '#94A3B8' }}>
                      <div style={{ fontSize: '24px', marginBottom: '8px' }}>📝</div>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>No FAQs yet</div>
                      <div style={{ fontSize: '11px', marginTop: '2px' }}>Add your first FAQ above</div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', padding: '16px 24px',
              borderTop: '1px solid #E2E8F0'
            }}>
              <div style={{ fontSize: '11px', color: '#64748B' }}>
                <span style={{ fontWeight: 600, color: '#059669' }}>{faqs.filter(f => f.active).length} active FAQs</span>
                <span style={{ margin: '0 6px' }}>•</span>
                <span style={{ color: '#94A3B8' }}>{faqs.filter(f => !f.active).length} disabled</span>
              </div>
              <button
                onClick={() => setShowFaqModal(false)}
                style={{
                  background: '#6366F1', color: '#FFFFFF', border: 'none',
                  borderRadius: '8px', padding: '8px 20px', fontSize: '12px', fontWeight: 600,
                  cursor: 'pointer', transition: 'background 0.12s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >
                Done
              </button>
            </div>

          </div>
        </>
      )}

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
