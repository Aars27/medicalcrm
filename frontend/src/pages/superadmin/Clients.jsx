import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import Toast from '../../components/shared/Toast'
import { colors } from '../../styles/theme'

/* ── Mock data ── */
const INITIAL_CLIENTS = [
  { id:1, name:'Dr. Amit Sharma',  phone:'9876543210', city:'Lucknow', type:'doctor',   plan:'pro',     status:'active',   payment:'paid',  messages:1240 },
  { id:2, name:'Glamour Salon',    phone:'9812345678', city:'Lucknow', type:'salon',    plan:'pro',     status:'active',   payment:'paid',  messages:890  },
  { id:3, name:'Excel Coaching',   phone:'9898765432', city:'Lucknow', type:'coaching', plan:'basic',   status:'active',   payment:'trial', messages:320  },
  { id:4, name:'PhysioFit Clinic', phone:'9765001234', city:'Lucknow', type:'physio',   plan:'pro',     status:'disabled', payment:'due',   messages:670  },
  { id:5, name:'Wellness Spa',     phone:'9654321098', city:'Lucknow', type:'spa',      plan:'premium', status:'active',   payment:'paid',  messages:1540 },
  { id:6, name:'Dr. Priya Dental', phone:'9743210987', city:'Lucknow', type:'dental',   plan:'premium', status:'active',   payment:'trial', messages:430  },
  { id:7, name:'FitZone Gym',      phone:'9632109876', city:'Lucknow', type:'gym',      plan:'basic',   status:'active',   payment:'paid',  messages:210  },
]

const TYPE_OPTIONS = [
  { value:'doctor',   label:'Doctor/Clinic' },
  { value:'physio',   label:'Physiotherapist' },
  { value:'salon',    label:'Salon/Spa' },
  { value:'coaching', label:'Coaching/Tutor' },
  { value:'gym',      label:'Gym/Fitness' },
  { value:'dental',   label:'Dental Clinic' },
  { value:'vet',      label:'Veterinary' },
  { value:'beauty',   label:'Beauty Parlour' },
  { value:'other',    label:'Other' },
]

const PLAN_OPTIONS = [
  { value:'basic',   label:'Basic – ₹999' },
  { value:'pro',     label:'Pro – ₹2,499' },
  { value:'premium', label:'Premium – ₹3,999' },
]

const PAYMENT_OPTIONS = [
  { value:'trial', label:'Trial' },
  { value:'paid',  label:'Paid' },
  { value:'due',   label:'Due' },
]

const FILTER_PILLS = ['All','Doctor','Salon','Coaching','Physio','Spa','Gym','Dental','Payment Due']

const EMPTY_FORM = {
  bizName:'', ownerName:'', type:'', phone:'', city:'Lucknow',
  email:'', password:'', plan:'basic', payment:'trial',
}

/* ── Styles ── */
const inputStyle = (invalid) => ({
  width:'100%', background:'#171d2e',
  border:`1px solid ${invalid ? '#ff6b6b' : '#222d45'}`,
  borderRadius:'8px', padding:'9px 12px',
  color:'#e4e8f4', fontSize:'13px', outline:'none',
  marginBottom:'12px', boxSizing:'border-box',
})

const sectionLabel = {
  fontSize:'11px', color:'#50597a', textTransform:'uppercase',
  letterSpacing:'0.8px', fontWeight:600,
  marginBottom:'12px', marginTop:'20px',
  paddingTop:'16px', borderTop:'1px solid #222d45',
  display:'block',
}

export default function Clients() {
  const navigate = useNavigate()
  const [clients, setClients]   = useState(INITIAL_CLIENTS)
  const [filter, setFilter]     = useState('All')
  const [search, setSearch]     = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [form, setForm]         = useState(EMPTY_FORM)
  const [errors, setErrors]     = useState({})
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false })

  /* ── Summary counts ── */
  const total   = clients.length
  const active  = clients.filter(c => c.status === 'active').length
  const trial   = clients.filter(c => c.payment === 'trial').length
  const due     = clients.filter(c => c.payment === 'due').length

  /* ── Filtered list ── */
  const visible = useMemo(() => {
    let list = [...clients]
    if (filter !== 'All') {
      if (filter === 'Payment Due') list = list.filter(c => c.payment === 'due')
      else list = list.filter(c => c.type === filter.toLowerCase())
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) || c.phone.includes(q)
      )
    }
    return list
  }, [clients, filter, search])

  /* ── Actions ── */
  const handleDisable = (client) => {
    const ok = window.confirm(`Disable ${client.name}? They will lose all access.`)
    if (ok) {
      setClients(prev => prev.map(c => c.id === client.id ? { ...c, status:'disabled' } : c))
      showToast('Client disabled', 'error')
    }
  }

  const handleEnable = (client) => {
    setClients(prev => prev.map(c => c.id === client.id ? { ...c, status:'active' } : c))
    showToast('Client enabled', 'success')
  }

  const showToast = (message, type) => {
    setToast({ message, type, visible: true })
  }

  /* ── Drawer form ── */
  const setField = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
    setErrors(prev => ({ ...prev, [key]: false }))
  }

  const handleSubmit = () => {
    const required = ['bizName','ownerName','type','phone','email','password']
    const newErrors = {}
    required.forEach(k => { if (!form[k].trim()) newErrors[k] = true })
    if (Object.keys(newErrors).length) { setErrors(newErrors); return }

    const newClient = {
      id: Date.now(),
      name: form.bizName,
      phone: form.phone,
      city: form.city || 'Lucknow',
      type: form.type,
      plan: form.plan,
      status: 'active',
      payment: form.payment,
      messages: 0,
    }
    setClients(prev => [newClient, ...prev])
    setDrawerOpen(false)
    setForm(EMPTY_FORM)
    setErrors({})
    showToast('Client created successfully', 'success')
  }

  /* ── Shared table cell style ── */
  const td = (extra = {}) => ({
    padding: '12px 14px',
    fontSize: '13px',
    color: colors.text2,
    borderBottom: `1px solid ${colors.border}`,
    verticalAlign: 'middle',
    ...extra,
  })

  return (
    <AdminLayout>

      {/* ── Header ── */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontSize:'20px', fontWeight:700, color:colors.text }}>Clients</h1>
          <p style={{ fontSize:'13px', color:colors.text2, marginTop:'3px' }}>
            {total} businesses on your platform
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => setDrawerOpen(true)}>+ Add client</Button>
      </div>

      {/* ── Summary cards ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'14px', marginBottom:'22px' }}>
        {[
          { label:'Total Clients',  value:total,  color:colors.purple },
          { label:'Active',         value:active, color:colors.green  },
          { label:'On Trial',       value:trial,  color:colors.amber  },
          { label:'Payment Due',    value:due,    color:colors.coral  },
        ].map(card => (
          <div key={card.label} style={{
            background:'#111520', border:`1px solid ${colors.border}`,
            borderRadius:'10px', padding:'14px 18px',
          }}>
            <div style={{ fontSize:'22px', fontWeight:700, color:card.color }}>{card.value}</div>
            <div style={{ fontSize:'11px', color:colors.text3, marginTop:'3px' }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* ── Filter + Search ── */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px', flexWrap:'wrap', gap:'10px' }}>
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
          {FILTER_PILLS.map(pill => {
            const active = filter === pill
            return (
              <button
                key={pill}
                onClick={() => setFilter(pill)}
                style={{
                  padding:'5px 14px', borderRadius:'20px', fontSize:'12px', fontWeight:500,
                  cursor:'pointer', transition:'all 0.15s',
                  border:`1px solid ${active ? colors.purple : colors.border}`,
                  background: active ? colors.purple + '10' : 'transparent',
                  color: active ? colors.text : colors.text2,
                }}
              >
                {pill}
              </button>
            )
          })}
        </div>
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding:'8px 14px', background:'#111520',
            border:`1px solid ${colors.border}`, borderRadius:'8px',
            color:colors.text, fontSize:'13px', outline:'none', width:'240px',
          }}
        />
      </div>

      {/* ── Payment due banner ── */}
      {due > 0 && (
        <div style={{
          background:'#ff6b6b10', border:'1px solid #ff6b6b30',
          borderRadius:'8px', padding:'12px 16px', marginBottom:'12px',
          color:'#ff6b6b', fontSize:'13px',
        }}>
          ⚠ {due} client(s) have overdue payments. They will be auto-disabled in 7 days.
        </div>
      )}

      {/* ── Table ── */}
      <div style={{
        background:colors.bg2, border:`1px solid ${colors.border}`,
        borderRadius:'14px', overflow:'hidden',
      }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'#0f1623' }}>
              {['Business','Type','Plan','Messages/mo','Payment','Status','Actions'].map(h => (
                <th key={h} style={{
                  padding:'11px 14px', textAlign:'left',
                  fontSize:'10px', color:colors.text3,
                  textTransform:'uppercase', letterSpacing:'0.6px', fontWeight:600,
                  borderBottom:`1px solid ${colors.border}`,
                  whiteSpace:'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding:'32px', textAlign:'center', color:colors.text3, fontSize:'13px' }}>
                  No clients match your filter.
                </td>
              </tr>
            ) : visible.map((c) => (
              <tr
                key={c.id}
                onClick={() => navigate(`/clients/${c.id}`)}
                style={{ transition:'background 0.1s', cursor:'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#171d2e'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Business */}
                <td style={td()}>
                  <div style={{ fontWeight:600, color:colors.text, fontSize:'13px' }}>{c.name}</div>
                  <div style={{ fontSize:'11px', color:colors.text3, marginTop:'2px' }}>+91 {c.phone}</div>
                </td>
                <td style={td()}><Badge label={c.type} /></td>
                <td style={td()}><Badge label={c.plan} /></td>
                <td style={td({ fontWeight:500, color:colors.text })}>{c.messages.toLocaleString()}</td>
                <td style={td()}><Badge label={c.payment} /></td>
                <td style={td()}><Badge label={c.status} /></td>
                {/* Actions */}
                <td style={td()} onClick={e => e.stopPropagation()}>
                  <div style={{ display:'flex', gap:'6px' }}>
                    {c.status === 'active' ? (
                      <Button variant="danger" size="sm" onClick={() => handleDisable(c)}>Disable</Button>
                    ) : (
                      <Button variant="success" size="sm" onClick={() => handleEnable(c)}>Enable</Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Add Client Drawer ── */}
      {drawerOpen && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setDrawerOpen(false)}
            style={{
              position:'fixed', inset:0,
              background:'rgba(0,0,0,0.5)',
              zIndex:40,
            }}
          />
          {/* Drawer */}
          <div style={{
            position:'fixed', right:0, top:0,
            width:'460px', height:'100vh',
            background:'#111520',
            borderLeft:`1px solid ${colors.border}`,
            zIndex:50, overflowY:'auto',
            padding:'24px',
            boxSizing:'border-box',
            display:'flex', flexDirection:'column',
          }}>
            {/* Drawer header */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'4px' }}>
              <h2 style={{ fontSize:'17px', fontWeight:700, color:colors.text }}>New Client</h2>
              <button
                onClick={() => { setDrawerOpen(false); setForm(EMPTY_FORM); setErrors({}) }}
                style={{
                  background:'transparent', border:'none', color:colors.text2,
                  fontSize:'20px', cursor:'pointer', lineHeight:1, padding:'4px',
                }}
              >✕</button>
            </div>

            <div style={{ flex:1 }}>
              {/* ── Business Info ── */}
              <span style={sectionLabel}>Business Info</span>

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Business Name *</label>
              <input
                placeholder="e.g. Dr. Amit Clinic"
                value={form.bizName}
                onChange={e => setField('bizName', e.target.value)}
                style={inputStyle(errors.bizName)}
              />

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Owner Name *</label>
              <input
                placeholder="e.g. Dr. Amit Sharma"
                value={form.ownerName}
                onChange={e => setField('ownerName', e.target.value)}
                style={inputStyle(errors.ownerName)}
              />

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Business Type *</label>
              <select
                value={form.type}
                onChange={e => setField('type', e.target.value)}
                style={{ ...inputStyle(errors.type), appearance:'none' }}
              >
                <option value="">Select type...</option>
                {TYPE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Phone *</label>
              <input
                placeholder="10-digit mobile"
                value={form.phone}
                onChange={e => setField('phone', e.target.value)}
                style={inputStyle(errors.phone)}
                maxLength={10}
              />

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>City</label>
              <input
                placeholder="City"
                value={form.city}
                onChange={e => setField('city', e.target.value)}
                style={inputStyle(false)}
              />

              {/* ── Login Credentials ── */}
              <span style={sectionLabel}>Login Credentials</span>

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Email *</label>
              <input
                type="email"
                placeholder="client@example.com"
                value={form.email}
                onChange={e => setField('email', e.target.value)}
                style={inputStyle(errors.email)}
              />

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Password *</label>
              <input
                type="password"
                placeholder="Set a password"
                value={form.password}
                onChange={e => setField('password', e.target.value)}
                style={inputStyle(errors.password)}
              />

              {/* ── Plan & Billing ── */}
              <span style={sectionLabel}>Plan & Billing</span>

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Plan</label>
              <select
                value={form.plan}
                onChange={e => setField('plan', e.target.value)}
                style={{ ...inputStyle(false), appearance:'none' }}
              >
                {PLAN_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>

              <label style={{ fontSize:'12px', color:colors.text2, display:'block', marginBottom:'5px' }}>Payment Status</label>
              <select
                value={form.payment}
                onChange={e => setField('payment', e.target.value)}
                style={{ ...inputStyle(false), appearance:'none' }}
              >
                {PAYMENT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Drawer footer */}
            <div style={{ paddingTop:'16px', borderTop:`1px solid ${colors.border}`, marginTop:'8px' }}>
              {Object.values(errors).some(Boolean) && (
                <p style={{ fontSize:'12px', color:'#ff6b6b', marginBottom:'10px' }}>
                  Please fill in all required fields.
                </p>
              )}
              <button
                onClick={handleSubmit}
                style={{
                  width:'100%', padding:'11px',
                  background:colors.purple, color:'#fff',
                  border:'none', borderRadius:'8px',
                  fontSize:'14px', fontWeight:600, cursor:'pointer',
                  transition:'opacity 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Create client
              </button>
            </div>
          </div>
        </>
      )}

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
