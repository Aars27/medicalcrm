import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ClientLayout from '../../components/layout/ClientLayout'
import Toast from '../../components/shared/Toast'
import {
  clientUser,
  mockPatients,
  mockAppointments,
  mockMessages
} from '../../data/clientMockData'

export default function Dashboard() {
  const navigate = useNavigate()
  
  // Dynamic list for appointments to allow sending reminders
  const [appointments, setAppointments] = useState(mockAppointments)
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false })
  const [hoveredAction, setHoveredAction] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type, visible: true })
  }

  // Retrieve user name from localStorage or fallback
  const rawUser = localStorage.getItem('user')
  const user = rawUser ? JSON.parse(rawUser) : clientUser
  const displayName = user.name || clientUser.name

  // Filter today's appointments (date === '2025-06-14')
  const todaysAppointments = useMemo(() => {
    return appointments.filter(apt => apt.date === '2025-06-14')
  }, [appointments])

  // Count of today's appointments
  const todayAptCount = todaysAppointments.length

  // Pending confirmations count for today
  const pendingConfirmCount = useMemo(() => {
    return todaysAppointments.filter(apt => apt.status === 'pending').length
  }, [todaysAppointments])

  const handleSendReminder = (id, patientName) => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return { ...apt, reminderSent: true }
      }
      return apt
    }))
    showToast(`Reminder sent to ${patientName}!`, 'success')
  }

  // Card icons style mapping
  const cardIconStyle = (bgColor, color) => ({
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    background: bgColor,
    color: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    marginBottom: '12px'
  })

  return (
    <ClientLayout>
      <div style={{ paddingBottom: '30px', fontFamily: "'Inter', sans-serif" }}>
        
        {/* Header */}
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
            Good morning, {displayName} 👋
          </h1>
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
            Here's your clinic overview for today
          </p>
        </div>

        {/* Auto-Reminder Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #EEF2FF, #F0FDF9)',
          border: '1.5px solid #C7D2FE',
          borderRadius: '12px',
          padding: '14px 18px',
          marginBottom: '24px',
          marginTop: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          boxShadow: '0 2px 8px rgba(99,102,241,0.04)'
        }}>
          <span style={{ fontSize: '24px' }}>🤖</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#6366F1' }}>Auto-reminder is ON</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Reminders send automatically every night at 9 PM</div>
          </div>
          
          {/* Pulsing indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#059669',
              animation: 'pulseLive 1.5s infinite'
            }} />
            <style>{`
              @keyframes pulseLive {
                0% { transform: scale(0.95); opacity: 0.5; }
                50% { transform: scale(1.25); opacity: 1; }
                100% { transform: scale(0.95); opacity: 0.5; }
              }
            `}</style>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#059669' }}>Live</span>
          </div>
        </div>

        {/* Stats Row Grid (4 Columns) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '14px',
          marginBottom: '24px'
        }}>
          {/* Card 1 */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={cardIconStyle('#EEF2FF', '#6366F1')}>👤</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#0F172A' }}>142</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B', marginTop: '4px' }}>Total Patients</div>
            <div style={{ fontSize: '11px', color: '#059669', marginTop: '6px', fontWeight: 500 }}>↑ 12 this month</div>
          </div>

          {/* Card 2 */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={cardIconStyle('#F0FDFA', '#0D9488')}>📅</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#0F172A' }}>{todayAptCount}</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B', marginTop: '4px' }}>Today's Appointments</div>
            <div style={{ fontSize: '11px', color: '#D97706', marginTop: '6px', fontWeight: 500 }}>
              {pendingConfirmCount} pending confirm
            </div>
          </div>

          {/* Card 3 */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={cardIconStyle('#F0FDF4', '#059669')}>💬</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#0F172A' }}>38</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B', marginTop: '4px' }}>Reminders Sent</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: '6px', fontWeight: 500 }}>This week</div>
          </div>

          {/* Card 4 */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={cardIconStyle('#FFFBEB', '#D97706')}>⏰</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#0F172A' }}>9</div>
            <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B', marginTop: '4px' }}>No-shows Prevented</div>
            <div style={{ fontSize: '11px', color: '#D97706', marginTop: '6px', fontWeight: 500 }}>Via WhatsApp reminder</div>
          </div>
        </div>

        {/* Two Column Layout (Left: Appointments list, Right: Quick Actions + Messages) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: '16px'
        }}>
          
          {/* Left Column: Today's Appointments */}
          <div style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            {/* Card Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1.5px solid #E2E8F0',
              paddingBottom: '12px',
              marginBottom: '14px'
            }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Today's Appointments</span>
              <span
                onClick={() => navigate('/client/appointments')}
                style={{ fontSize: '12px', fontWeight: 600, color: '#6366F1', cursor: 'pointer' }}
              >
                View all →
              </span>
            </div>

            {/* Appointment listing */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {todaysAppointments.length === 0 ? (
                <div style={{ padding: '20px 0', textAlign: 'center', color: '#64748B', fontSize: '13px' }}>
                  No appointments scheduled for today.
                </div>
              ) : (
                todaysAppointments.map((apt, index) => {
                  const statusColors = apt.status === 'confirmed'
                    ? { bg: '#F0FDF4', text: '#059669', border: '#BBF7D0' }
                    : (apt.status === 'cancelled'
                      ? { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' }
                      : { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' })
                      
                  return (
                    <div
                      key={apt.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px 0',
                        borderBottom: index < todaysAppointments.length - 1 ? '1px solid #F1F5F9' : 'none'
                      }}
                    >
                      {/* Left: Patient Name and Time/Type */}
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>{apt.patientName}</div>
                        <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                          ⏰ {apt.time} · <span style={{ textTransform: 'capitalize' }}>{apt.type}</span>
                        </div>
                      </div>

                      {/* Right: Badges & Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Status Badge */}
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: 600,
                          textTransform: 'capitalize',
                          background: statusColors.bg,
                          color: statusColors.text,
                          border: `1px solid ${statusColors.border}`
                        }}>
                          {apt.status}
                        </span>

                        {/* Reminder Badge/Button */}
                        {apt.reminderSent ? (
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: 600,
                            background: '#F0FDF4',
                            color: '#059669'
                          }}>
                            ✓ Sent
                          </span>
                        ) : (
                          <button
                            onClick={() => handleSendReminder(apt.id, apt.patientName)}
                            style={{
                              border: '1px solid #6366F1',
                              color: '#6366F1',
                              background: 'transparent',
                              borderRadius: '6px',
                              padding: '4px 10px',
                              fontSize: '11px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              outline: 'none',
                              transition: 'all 0.15s'
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = '#6366F1'
                              e.currentTarget.style.color = '#FFFFFF'
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = 'transparent'
                              e.currentTarget.style.color = '#6366F1'
                            }}
                          >
                            Send Reminder
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          {/* Right Column: Quick Actions & Recent Messages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Quick Actions Card */}
            <div style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '14px',
              padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#0F172A',
                borderBottom: '1.5px solid #E2E8F0',
                paddingBottom: '12px',
                marginBottom: '14px'
              }}>
                Quick Actions
              </div>

              {/* 2x2 Action buttons grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px'
              }}>
                {[
                  { label: 'Book Appointment', icon: '📅', path: '/client/appointments' },
                  { label: 'Add Patient', icon: '👤', path: '/client/patients' },
                  { label: 'Send Message', icon: '💬', path: '/client/messages' },
                  { label: 'Broadcast', icon: '📢', path: '/client/broadcast' }
                ].map((act, index) => {
                  const isHovered = hoveredAction === index
                  return (
                    <div
                      key={index}
                      onClick={() => navigate(act.path)}
                      onMouseEnter={() => setHoveredAction(index)}
                      onMouseLeave={() => setHoveredAction(null)}
                      style={{
                        background: isHovered ? '#EEF2FF' : '#F8F9FC',
                        border: '1.5px solid #E2E8F0',
                        borderColor: isHovered ? '#6366F1' : '#E2E8F0',
                        borderRadius: '10px',
                        padding: '14px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ fontSize: '20px', marginBottom: '6px' }}>{act.icon}</div>
                      <div style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: isHovered ? '#6366F1' : '#374151'
                      }}>
                        {act.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Messages Card */}
            <div style={{
              background: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: '14px',
              padding: '20px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#0F172A',
                borderBottom: '1.5px solid #E2E8F0',
                paddingBottom: '12px',
                marginBottom: '14px'
              }}>
                Recent Messages
              </div>

              {/* Message items list */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {mockMessages.slice(0, 3).map((msg, index) => (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 0',
                      borderBottom: index < mockMessages.length - 1 ? '1px solid #F1F5F9' : 'none'
                    }}
                  >
                    {/* Left: Chat Icon in colored circle */}
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: '#EEF2FF',
                      color: '#6366F1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px'
                    }}>
                      💬
                    </div>

                    {/* Middle: Patient Name & Template */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: '#0F172A',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {msg.patient}
                      </div>
                      <div style={{
                        fontSize: '11px',
                        color: '#64748B',
                        marginTop: '1px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {msg.template}
                      </div>
                    </div>

                    {/* Right: Time and status badge */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px' }}>
                      <span style={{ fontSize: '10px', color: '#94A3B8' }}>
                        {msg.sentAt.split(' ')[1]}
                      </span>
                      <span style={{
                        padding: '1px 6px',
                        borderRadius: '8px',
                        fontSize: '9px',
                        fontWeight: 600,
                        background: '#F0FDF4',
                        color: '#059669',
                        textTransform: 'capitalize'
                      }}>
                        {msg.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Global Toast */}
        <Toast
          message={toast.message}
          type={toast.type}
          visible={toast.visible}
          onHide={() => setToast(prev => ({ ...prev, visible: false }))}
        />
      </div>
    </ClientLayout>
  )
}
