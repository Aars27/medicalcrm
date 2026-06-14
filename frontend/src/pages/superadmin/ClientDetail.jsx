import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import Toggle from '../../components/shared/Toggle'
import Toast from '../../components/shared/Toast'
import { colors } from '../../styles/theme'

/* ── Mock data ── */
const mockClients = [
  { id:1, name:'Dr. Amit Sharma',  phone:'9876543210', city:'Lucknow', type:'doctor',   plan:'pro',     status:'active',   payment:'paid',  messages:1240,
    email:'amit@clinic.com',      owner:'Dr. Amit Sharma',   address:'123 Hazratganj, Lucknow',  joinDate:'2025-01-15', trialEnd:null,
    whatsappNumber:'919876543210', senderName:'Dr. Sharma Clinic',
    features:{ whatsapp:true, broadcast:true, email:true, chatbot:true, followup:true } },
  { id:2, name:'Glamour Salon',    phone:'9812345678', city:'Lucknow', type:'salon',    plan:'pro',     status:'active',   payment:'paid',  messages:890,
    email:'glamour@salon.com',    owner:'Priya Verma',       address:'45 Gomti Nagar, Lucknow',  joinDate:'2025-02-20', trialEnd:null,
    whatsappNumber:'919812345678', senderName:'Glamour Salon',
    features:{ whatsapp:true, broadcast:true, email:true, chatbot:false, followup:true } },
  { id:3, name:'Excel Coaching',   phone:'9898765432', city:'Lucknow', type:'coaching', plan:'basic',   status:'active',   payment:'trial', messages:320,
    email:'excel@coaching.com',   owner:'Rajesh Kumar',      address:'67 Alambagh, Lucknow',     joinDate:'2025-06-01', trialEnd:'2025-06-15',
    whatsappNumber:'919898765432', senderName:'Excel Coaching Center',
    features:{ whatsapp:true, broadcast:false, email:false, chatbot:false, followup:true } },
  { id:4, name:'PhysioFit Clinic', phone:'9765001234', city:'Lucknow', type:'physio',   plan:'pro',     status:'disabled', payment:'due',   messages:670,
    email:'physio@fit.com',       owner:'Dr. Neha Singh',    address:'89 Indira Nagar, Lucknow', joinDate:'2025-03-10', trialEnd:null,
    whatsappNumber:'919765001234', senderName:'PhysioFit Clinic',
    features:{ whatsapp:true, broadcast:true, email:true, chatbot:true, followup:true } },
  { id:5, name:'Wellness Spa',     phone:'9654321098', city:'Lucknow', type:'spa',      plan:'premium', status:'active',   payment:'paid',  messages:1540,
    email:'wellness@spa.com',     owner:'Sonia Mehta',       address:'12 Vikas Nagar, Lucknow',  joinDate:'2025-01-05', trialEnd:null,
    whatsappNumber:'919654321098', senderName:'Wellness Spa & Salon',
    features:{ whatsapp:true, broadcast:true, email:true, chatbot:true, followup:true } },
  { id:6, name:'Dr. Priya Dental', phone:'9743210987', city:'Lucknow', type:'dental',   plan:'premium', status:'active',   payment:'trial', messages:430,
    email:'priya@dental.com',     owner:'Dr. Priya Gupta',   address:'34 Aliganj, Lucknow',      joinDate:'2025-06-05', trialEnd:'2025-06-19',
    whatsappNumber:'919743210987', senderName:'Dr. Priya Dental Clinic',
    features:{ whatsapp:true, broadcast:true, email:true, chatbot:false, followup:true } },
  { id:7, name:'FitZone Gym',      phone:'9632109876', city:'Lucknow', type:'gym',      plan:'basic',   status:'active',   payment:'paid',  messages:210,
    email:'fitzone@gym.com',      owner:'Rohit Sharma',      address:'56 Rajajipuram, Lucknow',  joinDate:'2025-04-15', trialEnd:null,
    whatsappNumber:'919632109876', senderName:'FitZone Gym',
    features:{ whatsapp:false, broadcast:false, email:false, chatbot:false, followup:false } },
]

/* ── Type → icon ── */
const TYPE_ICON = {
  doctor:'🏥', salon:'💇', coaching:'📚', physio:'🦴',
  spa:'💆', dental:'🦷', gym:'💪', vet:'🐾', beauty:'💅',
}

/* ── Activity timeline (mock) ── */
const ACTIVITY = [
  { action:'WhatsApp reminder sent',  detail:'48 messages delivered',                  time:'Today 9:00 PM',  icon:'💬' },
  { action:'New patient added',       detail:'Rahul Verma added by receptionist',      time:'Today 2:30 PM',  icon:'👤' },
  { action:'Appointment booked',      detail:'6 appointments booked by Dr. Sharma',    time:'Yesterday',      icon:'📅' },
  { action:'Broadcast sent',          detail:'120 patients received offer message',    time:'3 days ago',     icon:'📢' },
  { action:'Login',                   detail:'Client logged in from Lucknow',          time:'3 days ago',     icon:'🔐' },
]

/* ── Feature labels ── */
const FEATURES = [
  { key:'whatsapp',  label:'WhatsApp messaging' },
  { key:'broadcast', label:'Bulk broadcast' },
  { key:'email',     label:'Email messaging' },
  { key:'chatbot',   label:'Chatbot' },
  { key:'followup',  label:'Follow-up automation' },
]

/* ── Small card wrapper ── */
function Card({ children, style = {} }) {
  return (
    <div style={{
      background: colors.bg2,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '14px',
      ...style,
    }}>
      {children}
    </div>
  )
}

function CardTitle({ children }) {
  return (
    <div style={{
      fontSize: '13px', fontWeight: 700, color: colors.text,
      paddingBottom: '12px', marginBottom: '14px',
      borderBottom: `1px solid ${colors.border}`,
    }}>
      {children}
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display:'flex', alignItems:'flex-start', gap:'8px', marginBottom:'10px' }}>
      <span style={{ fontSize:'13px', marginTop:'1px' }}>{icon}</span>
      <div>
        <div style={{ fontSize:'10px', color:colors.text3, textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'1px' }}>{label}</div>
        <div style={{ fontSize:'13px', color:colors.text }}>{value}</div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════ */
export default function ClientDetail() {
  const { id }    = useParams()
  const navigate  = useNavigate()

  const base = mockClients.find(c => c.id === Number(id))

  const [client,   setClient]   = useState(base)
  const [features, setFeatures] = useState(base?.features ?? {})
  const [toast,    setToast]    = useState({ message:'', type:'success', visible:false })

  const showToast = (message, type = 'success') =>
    setToast({ message, type, visible: true })

  if (!client) {
    return (
      <AdminLayout>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', color:colors.text2 }}>
          <div style={{ fontSize:'40px', marginBottom:'12px' }}>😕</div>
          <p style={{ fontSize:'16px', fontWeight:600, color:colors.text }}>Client not found</p>
          <button onClick={() => navigate('/clients')} style={{ marginTop:'16px', background:'transparent', border:`1px solid ${colors.border}`, color:colors.text2, padding:'8px 18px', borderRadius:'8px', cursor:'pointer', fontSize:'13px' }}>
            ← Back to Clients
          </button>
        </div>
      </AdminLayout>
    )
  }

  const handleToggleStatus = () => {
    const next = client.status === 'active' ? 'disabled' : 'active'
    setClient(prev => ({ ...prev, status: next }))
    showToast(next === 'active' ? 'Client enabled' : 'Client disabled', next === 'active' ? 'success' : 'error')
  }

  const toggleFeature = (key) => {
    setFeatures(prev => {
      const next = { ...prev, [key]: !prev[key] }
      return next
    })
    showToast('Feature setting saved', 'success')
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(client.email)
    showToast('Email copied!', 'success')
  }

  const payColor =
    client.payment === 'paid'  ? colors.green :
    client.payment === 'trial' ? colors.amber : colors.coral

  const typeIcon = TYPE_ICON[client.type] ?? '🏢'

  return (
    <AdminLayout>

      {/* ── Top bar ── */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px', flexWrap:'wrap', gap:'10px' }}>
        <Button variant="ghost" size="sm" onClick={() => navigate('/clients')}>
          ← Back to Clients
        </Button>
        <div style={{ display:'flex', gap:'8px' }}>
          {client.status === 'active' ? (
            <Button variant="danger" size="md" onClick={handleToggleStatus}>Disable Client</Button>
          ) : (
            <Button variant="success" size="md" onClick={handleToggleStatus}>Enable Client</Button>
          )}
          <Button variant="ghost" size="md">Edit Details</Button>
        </div>
      </div>

      {/* ── Profile header card ── */}
      <div style={{
        background: colors.bg2, border: `1px solid ${colors.border}`,
        borderRadius: '14px', padding: '24px', marginBottom: '16px',
      }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:'20px' }}>

          {/* Left: avatar + name */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'12px' }}>
              <div style={{
                width:'52px', height:'52px', borderRadius:'12px',
                background: colors.purple + '26',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'26px', flexShrink:0,
              }}>
                {typeIcon}
              </div>
              <div>
                <div style={{ fontSize:'22px', fontWeight:700, color:colors.text, lineHeight:1.2 }}>{client.name}</div>
                <div style={{ fontSize:'13px', color:colors.text2, marginTop:'3px' }}>{client.owner}</div>
              </div>
            </div>
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
              <Badge label={client.type} />
              <Badge label={client.plan} />
              <Badge label={client.status} />
            </div>
          </div>

          {/* Right: info grid */}
          <div style={{ minWidth:'240px' }}>
            <InfoRow icon="📞" label="Phone"   value={`+91 ${client.phone}`} />
            <InfoRow icon="📧" label="Email"   value={client.email} />
            <InfoRow icon="📍" label="Address" value={client.address} />
            <InfoRow icon="📅" label="Joined"  value={new Date(client.joinDate).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })} />
          </div>
        </div>

        {/* Payment banners */}
        {client.payment === 'trial' && client.trialEnd && (
          <div style={{
            marginTop:'16px', background: colors.amber + '15',
            border:`1px solid ${colors.amber}33`, borderRadius:'8px',
            padding:'10px 14px', fontSize:'12px', color: colors.amber, fontWeight:500,
          }}>
            ⏳ Trial period ends on {new Date(client.trialEnd).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}
          </div>
        )}
        {client.payment === 'due' && (
          <div style={{
            marginTop:'16px', background:'#ff6b6b10',
            border:'1px solid #ff6b6b33', borderRadius:'8px',
            padding:'10px 14px', fontSize:'12px', color:'#ff6b6b', fontWeight:500,
          }}>
            ⚠ Payment overdue — service will be disabled in 7 days
          </div>
        )}
      </div>

      {/* ── Stats row ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px', marginBottom:'20px' }}>
        {[
          { label:'Messages This Month', value: client.messages.toLocaleString(), color: colors.teal  },
          { label:'Current Plan',        value: client.plan.charAt(0).toUpperCase() + client.plan.slice(1), color: colors.purple },
          { label:'Payment Status',      value: client.payment.charAt(0).toUpperCase() + client.payment.slice(1), color: payColor  },
        ].map(s => (
          <div key={s.label} style={{
            background: colors.bg2, border:`1px solid ${colors.border}`,
            borderRadius:'10px', padding:'16px 18px',
          }}>
            <div style={{ fontSize:'22px', fontWeight:700, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:'11px', color:colors.text3, marginTop:'3px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Two-column layout ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', alignItems:'start' }}>

        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Feature Access */}
          <Card>
            <CardTitle>Feature Access</CardTitle>
            {FEATURES.map((f, i) => (
              <div key={f.key} style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                padding:'10px 0',
                borderBottom: i < FEATURES.length - 1 ? `1px solid ${colors.border}` : 'none',
              }}>
                <div style={{ fontSize:'13px', color: features[f.key] ? colors.text : colors.text3, fontWeight:500 }}>
                  {f.label}
                </div>
                <Toggle on={!!features[f.key]} onToggle={() => toggleFeature(f.key)} />
              </div>
            ))}
          </Card>

          {/* Login Credentials */}
          <Card>
            <CardTitle>Login Credentials</CardTitle>

            <div style={{ marginBottom:'12px' }}>
              <div style={{ fontSize:'10px', color:colors.text3, textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'5px' }}>Email</div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'8px' }}>
                <span style={{ fontSize:'13px', color:colors.text }}>{client.email}</span>
                <button onClick={copyEmail} style={{
                  background:'transparent', border:`1px solid ${colors.border}`,
                  borderRadius:'6px', color:colors.text2, fontSize:'11px',
                  padding:'3px 10px', cursor:'pointer',
                }}>
                  Copy
                </button>
              </div>
            </div>

            <div style={{ marginBottom:'12px' }}>
              <div style={{ fontSize:'10px', color:colors.text3, textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'5px' }}>Password</div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'8px' }}>
                <span style={{ fontSize:'13px', color:colors.text, letterSpacing:'3px' }}>••••••••</span>
                <Button variant="ghost" size="sm">Reset password</Button>
              </div>
            </div>

            <div>
              <div style={{ fontSize:'10px', color:colors.text3, textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'5px' }}>Last login</div>
              <span style={{ fontSize:'13px', color:colors.text2 }}>2 hours ago</span>
            </div>
          </Card>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div>
          {/* Recent Activity */}
          <Card>
            <CardTitle>Recent Activity</CardTitle>
            <div style={{ position:'relative' }}>
              {ACTIVITY.map((item, i) => (
                <div key={i} style={{ display:'flex', gap:'12px', marginBottom: i < ACTIVITY.length - 1 ? '0' : '0' }}>
                  {/* Icon + vertical line */}
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flexShrink:0 }}>
                    <div style={{
                      width:'36px', height:'36px', borderRadius:'50%',
                      background: colors.bg3,
                      border:`1px solid ${colors.border}`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:'15px', flexShrink:0, zIndex:1,
                    }}>
                      {item.icon}
                    </div>
                    {i < ACTIVITY.length - 1 && (
                      <div style={{ width:'2px', flex:1, background:colors.border, minHeight:'20px', margin:'2px 0' }} />
                    )}
                  </div>
                  {/* Content */}
                  <div style={{ paddingBottom: i < ACTIVITY.length - 1 ? '16px' : '0', flex:1 }}>
                    <div style={{ fontSize:'13px', fontWeight:600, color:colors.text }}>{item.action}</div>
                    <div style={{ fontSize:'11px', color:colors.text2, marginTop:'2px' }}>{item.detail}</div>
                    <div style={{ fontSize:'10px', color:colors.text3, marginTop:'3px' }}>{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardTitle>Quick Actions</CardTitle>
            <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
              {[
                'Send announcement to client',
                'View message logs',
                'Download client report',
              ].map(label => (
                <button
                  key={label}
                  style={{
                    width:'100%', padding:'9px 14px', textAlign:'left',
                    background:'transparent', border:`1px solid ${colors.border}`,
                    borderRadius:'8px', color:colors.text2, fontSize:'13px',
                    cursor:'pointer', transition:'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = colors.border2; e.currentTarget.style.color = colors.text }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border;  e.currentTarget.style.color = colors.text2 }}
                >
                  {label}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* ── Toast ── */}
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onHide={() => setToast(prev => ({ ...prev, visible: false }))}
      />

    </AdminLayout>
  )
}
