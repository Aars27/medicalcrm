import { useState, useMemo } from 'react'
import ClientLayout from '../../components/layout/ClientLayout'
import { mockPatients } from '../../data/clientMockData'

/* ─── helpers ─── */
const TAG_STYLE = {
  regular:  { bg: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE' },
  vip:      { bg: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
  new:      { bg: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' },
  inactive: { bg: '#F1F5F9', color: '#64748B', border: '1px solid #CBD5E1' },
}

function TagBadge({ tag }) {
  const s = TAG_STYLE[tag] ?? TAG_STYLE.regular
  return (
    <span style={{
      padding: '2px 9px', borderRadius: '12px',
      fontSize: '11px', fontWeight: 600,
      background: s.bg, color: s.color, border: s.border,
      textTransform: 'capitalize'
    }}>{tag}</span>
  )
}

function StatusBadge({ optedOut }) {
  return optedOut
    ? <span style={{ padding: '2px 9px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' }}>Opted out</span>
    : <span style={{ padding: '2px 9px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0' }}>Active</span>
}

function Avatar({ name, size = 32, fontSize = 13 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: '#EEF2FF', color: '#6366F1',
      fontWeight: 700, fontSize,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0
    }}>
      {name.charAt(0).toUpperCase()}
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
  marginBottom: '12px', transition: 'all 0.15s'
})

const VISIT_HISTORY = [
  { date: 'June 8, 2025',  type: 'BP Check' },
  { date: 'May 20, 2025',  type: 'Follow-up' },
  { date: 'April 15, 2025', type: 'Routine' },
]

/* ─── main component ─── */
export default function Patients() {
  const [patients, setPatients] = useState(mockPatients)
  const [search, setSearch]     = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [tagFilter, setTagFilter] = useState('all')

  /* modals / drawer */
  const [viewPatient, setViewPatient] = useState(null)   // detail modal
  const [showDrawer, setShowDrawer]   = useState(false)  // add drawer
  const [showImport, setShowImport]   = useState(false)  // import modal
  const [importing, setImporting]     = useState(false)

  /* toast */
  const [toast, setToast] = useState({ msg: '', visible: false })
  const showToast = (msg) => {
    setToast({ msg, visible: true })
    setTimeout(() => setToast({ msg: '', visible: false }), 3000)
  }

  /* drawer form */
  const emptyForm = { name: '', phone: '', email: '', dob: '', tag: 'regular', notes: '' }
  const [form, setForm]       = useState(emptyForm)
  const [errors, setErrors]   = useState({})
  const [focusField, setFocus] = useState(null)

  /* filtered list */
  const filtered = useMemo(() => {
    return patients.filter(p => {
      const matchSearch = search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.phone.includes(search)
      const matchTag = tagFilter === 'all' || p.tag === tagFilter
      return matchSearch && matchTag
    })
  }, [patients, search, tagFilter])

  const optedOutCount = patients.filter(p => p.optedOut).length

  /* drawer submit */
  const handleAddPatient = () => {
    const errs = {}
    if (!form.name.trim())  errs.name  = 'This field is required'
    if (!form.phone.trim()) errs.phone = 'This field is required'
    if (Object.keys(errs).length) { setErrors(errs); return }

    const newP = {
      id: Date.now(),
      name: form.name, phone: form.phone,
      email: form.email, dob: form.dob,
      lastVisit: new Date().toISOString().split('T')[0],
      notes: form.notes, optedOut: false,
      tag: form.tag
    }
    setPatients(prev => [newP, ...prev])
    setForm(emptyForm); setErrors({})
    setShowDrawer(false)
    showToast('Patient added successfully')
  }

  /* import */
  const handleImport = () => {
    setImporting(true)
    setTimeout(() => {
      setImporting(false); setShowImport(false)
      showToast('48 patients imported successfully')
    }, 1500)
  }

  return (
    <ClientLayout>
      <style>{`
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeIn  { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* ── PAGE HEADER ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Patients</h1>
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', marginBottom: 0 }}>
            {patients.length} patients registered
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Import Excel */}
          <button
            onClick={() => setShowImport(true)}
            style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', color: '#64748B', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s', fontWeight: 500 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366F1'; e.currentTarget.style.color = '#6366F1' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#64748B' }}
          >⬆ Import Excel</button>
          {/* Add Patient */}
          <button
            onClick={() => { setForm(emptyForm); setErrors({}); setShowDrawer(true) }}
            style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
            onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
          >+ Add Patient</button>
        </div>
      </div>

      {/* ── SEARCH + FILTER ROW ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '16px' }}>
        {/* Search */}
        <div style={{ position: 'relative', width: '280px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '14px', color: '#94A3B8', pointerEvents: 'none' }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search by name or phone..."
            style={{
              width: '100%', boxSizing: 'border-box',
              background: '#FFFFFF',
              border: `1.5px solid ${searchFocused ? '#6366F1' : '#E2E8F0'}`,
              boxShadow: searchFocused ? '0 0 0 3px #6366F115' : 'none',
              borderRadius: '8px', padding: '9px 14px 9px 36px',
              color: '#0F172A', fontSize: '13px', outline: 'none', transition: 'all 0.15s'
            }}
          />
        </div>

        {/* Tag filter pills */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {['all', 'regular', 'vip', 'new', 'inactive'].map(t => {
            const active = tagFilter === t
            return (
              <button key={t} onClick={() => setTagFilter(t)} style={{
                padding: '6px 14px', borderRadius: '20px', fontSize: '12px',
                cursor: 'pointer', border: '1.5px solid',
                borderColor: active ? '#6366F1' : '#E2E8F0',
                background: active ? '#EEF2FF' : '#FFFFFF',
                color: active ? '#6366F1' : '#64748B',
                fontWeight: active ? 600 : 400,
                textTransform: 'capitalize', transition: 'all 0.15s', outline: 'none'
              }}>{t === 'all' ? 'All' : t}</button>
            )
          })}
        </div>
      </div>

      {/* ── OPTED-OUT BANNER ── */}
      {optedOutCount > 0 && (
        <div style={{
          background: '#FFFBEB', border: '1.5px solid #FDE68A',
          borderRadius: '10px', padding: '12px 16px',
          marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px'
        }}>
          <span style={{ color: '#D97706', fontSize: '16px' }}>⚠</span>
          <span style={{ fontSize: '13px', color: '#92400E' }}>
            {optedOutCount} patient{optedOutCount > 1 ? 's have' : ' has'} opted out of WhatsApp messages. They won't receive any automated messages.
          </span>
        </div>
      )}

      {/* ── PATIENTS TABLE ── */}
      <div style={{
        background: '#FFFFFF', border: '1.5px solid #E2E8F0',
        borderRadius: '14px', overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8F9FC', borderBottom: '1.5px solid #E2E8F0' }}>
              {['Patient', 'Phone', 'Last Visit', 'Tag', 'Status', 'Actions'].map(h => (
                <th key={h} style={{
                  padding: '11px 16px', textAlign: 'left',
                  fontSize: '11px', color: '#94A3B8', fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.5px'
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '48px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>👤</div>
                  <div style={{ fontSize: '13px', color: '#94A3B8' }}>No patients match your search</div>
                </td>
              </tr>
            ) : filtered.map((p, idx) => (
              <tr
                key={p.id}
                style={{ borderBottom: idx < filtered.length - 1 ? '1px solid #F1F5F9' : 'none', transition: 'background 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#F8F9FC'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Patient */}
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Avatar name={p.name} />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{p.name}</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '1px' }}>{p.email}</div>
                    </div>
                  </div>
                </td>
                {/* Phone */}
                <td style={{ padding: '14px 16px', fontSize: '13px', color: '#64748B' }}>{p.phone}</td>
                {/* Last Visit */}
                <td style={{ padding: '14px 16px', fontSize: '13px', color: '#64748B' }}>{p.lastVisit}</td>
                {/* Tag */}
                <td style={{ padding: '14px 16px' }}><TagBadge tag={p.tag} /></td>
                {/* Status */}
                <td style={{ padding: '14px 16px' }}><StatusBadge optedOut={p.optedOut} /></td>
                {/* Actions */}
                <td style={{ padding: '14px 16px' }}>
                  <button
                    onClick={() => setViewPatient(p)}
                    style={{ background: '#FFFFFF', border: '1.5px solid #E2E8F0', color: '#64748B', borderRadius: '6px', padding: '5px 12px', fontSize: '12px', cursor: 'pointer', fontWeight: 500, transition: 'all 0.15s', outline: 'none' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366F1'; e.currentTarget.style.color = '#6366F1' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#64748B' }}
                  >View</button>
                  <button
                    style={{ background: '#EEF2FF', color: '#6366F1', border: '1.5px solid #C7D2FE', borderRadius: '6px', padding: '5px 12px', fontSize: '12px', marginLeft: '6px', cursor: 'pointer', fontWeight: 500, transition: 'all 0.15s', outline: 'none' }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#6366F1'; e.currentTarget.style.color = '#FFFFFF' }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#EEF2FF'; e.currentTarget.style.color = '#6366F1' }}
                  >Message</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ══════════════════════════════════════════
          ADD PATIENT DRAWER
      ══════════════════════════════════════════ */}
      {showDrawer && (
        <>
          {/* Overlay */}
          <div onClick={() => setShowDrawer(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.3)', zIndex: 40 }} />
          {/* Drawer */}
          <div style={{
            position: 'fixed', right: 0, top: 0, width: '420px', height: '100vh',
            background: '#FFFFFF', borderLeft: '1.5px solid #E2E8F0',
            zIndex: 50, overflowY: 'auto', padding: '24px', boxSizing: 'border-box',
            boxShadow: '-4px 0 24px rgba(0,0,0,0.08)',
            animation: 'slideIn 0.22s ease-out',
            display: 'flex', flexDirection: 'column'
          }}>
            {/* Drawer header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A' }}>Add New Patient</span>
              <button
                onClick={() => setShowDrawer(false)}
                style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#F8F9FC', color: '#94A3B8', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#DC2626'; e.currentTarget.style.borderColor = '#FECACA' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = '#E2E8F0' }}
              >✕</button>
            </div>

            {/* ── Basic Info ── */}
            <SectionLabel>Basic Info</SectionLabel>

            <FieldWrap label="Full Name *" error={errors.name}>
              <input
                value={form.name}
                onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: '' })) }}
                onFocus={() => setFocus('name')} onBlur={() => setFocus(null)}
                placeholder="Rahul Verma"
                style={{ ...inputStyle(focusField === 'name'), borderColor: errors.name ? '#DC2626' : focusField === 'name' ? '#6366F1' : '#E2E8F0' }}
              />
            </FieldWrap>

            <FieldWrap label="Phone *" error={errors.phone}>
              <input
                value={form.phone}
                onChange={e => { setForm(p => ({ ...p, phone: e.target.value })); setErrors(p => ({ ...p, phone: '' })) }}
                onFocus={() => setFocus('phone')} onBlur={() => setFocus(null)}
                placeholder="9876XXXXXX"
                style={{ ...inputStyle(focusField === 'phone'), borderColor: errors.phone ? '#DC2626' : focusField === 'phone' ? '#6366F1' : '#E2E8F0' }}
              />
            </FieldWrap>

            <FieldWrap label="Email">
              <input
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                onFocus={() => setFocus('email')} onBlur={() => setFocus(null)}
                placeholder="email@example.com"
                style={inputStyle(focusField === 'email')}
              />
            </FieldWrap>

            {/* ── Additional Info ── */}
            <SectionLabel>Additional Info</SectionLabel>

            <FieldWrap label="Date of Birth">
              <input type="date"
                value={form.dob}
                onChange={e => setForm(p => ({ ...p, dob: e.target.value }))}
                onFocus={() => setFocus('dob')} onBlur={() => setFocus(null)}
                style={inputStyle(focusField === 'dob')}
              />
            </FieldWrap>

            <FieldWrap label="Tag">
              <select
                value={form.tag}
                onChange={e => setForm(p => ({ ...p, tag: e.target.value }))}
                style={{ ...inputStyle(false), cursor: 'pointer', appearance: 'auto' }}
              >
                <option value="regular">Regular</option>
                <option value="vip">VIP</option>
                <option value="new">New</option>
                <option value="inactive">Inactive</option>
              </select>
            </FieldWrap>

            <FieldWrap label="Notes">
              <textarea
                rows={3} value={form.notes}
                onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                onFocus={() => setFocus('notes')} onBlur={() => setFocus(null)}
                placeholder="Any medical notes..."
                style={{ ...inputStyle(focusField === 'notes'), resize: 'vertical', fontFamily: 'inherit' }}
              />
            </FieldWrap>

            {/* Spacer */}
            <div style={{ flex: 1 }} />

            {/* Footer */}
            <div style={{ borderTop: '1.5px solid #E2E8F0', paddingTop: '16px' }}>
              <button
                onClick={handleAddPatient}
                style={{ width: '100%', background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#4F46E5'}
                onMouseLeave={e => e.currentTarget.style.background = '#6366F1'}
              >Add Patient</button>
            </div>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════
          PATIENT DETAIL MODAL
      ══════════════════════════════════════════ */}
      {viewPatient && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={() => setViewPatient(null)}>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF', borderRadius: '16px',
              width: 'min(520px, 92vw)', maxHeight: '80vh', overflowY: 'auto',
              padding: '28px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              animation: 'fadeIn 0.18s ease-out'
            }}>
            {/* Top Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <Avatar name={viewPatient.name} size={48} fontSize={20} />
                <div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A' }}>{viewPatient.name}</div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                    <TagBadge tag={viewPatient.tag} />
                    {viewPatient.optedOut && (
                      <span style={{ padding: '2px 9px', borderRadius: '12px', fontSize: '11px', fontWeight: 600, background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' }}>Opted out</span>
                    )}
                  </div>
                </div>
              </div>
              <button onClick={() => setViewPatient(null)}
                style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#F8F9FC', color: '#94A3B8', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.color = '#DC2626'; e.currentTarget.style.borderColor = '#FECACA' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = '#E2E8F0' }}
              >✕</button>
            </div>

            {/* Info Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              {[
                { icon: '📞', label: 'Phone', value: viewPatient.phone },
                { icon: '📧', label: 'Email', value: viewPatient.email || '—' },
                { icon: '🎂', label: 'DOB', value: viewPatient.dob || '—' },
                { icon: '📅', label: 'Last visit', value: viewPatient.lastVisit },
              ].map(item => (
                <div key={item.label} style={{ background: '#F8F9FC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '3px' }}>{item.icon} {item.label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#0F172A' }}>{item.value}</div>
                </div>
              ))}
              {/* Notes — full width */}
              <div style={{ gridColumn: '1 / -1', background: '#F8F9FC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 12px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '3px' }}>📝 Notes</div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#0F172A' }}>{viewPatient.notes || '—'}</div>
              </div>
            </div>

            {/* Visit History */}
            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', marginBottom: '12px' }}>Visit History</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {VISIT_HISTORY.map((v, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#64748B' }}>
                    <span style={{ color: '#6366F1', fontSize: '10px' }}>●</span>
                    <span style={{ fontWeight: 500, color: '#0F172A' }}>{v.date}</span>
                    <span>—</span>
                    <span>{v.type}</span>
                    <span style={{ marginLeft: 'auto', color: '#059669', fontWeight: 600 }}>✓ Completed</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{ borderTop: '1.5px solid #E2E8F0', paddingTop: '16px', display: 'flex', gap: '10px' }}>
              <button style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Send Message</button>
              <button style={{ background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>Edit Patient</button>
              <button onClick={() => setViewPatient(null)} style={{ background: '#FFFFFF', color: '#64748B', border: '1.5px solid #E2E8F0', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', marginLeft: 'auto' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════
          EXCEL IMPORT MODAL
      ══════════════════════════════════════════ */}
      {showImport && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          onClick={() => !importing && setShowImport(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            background: '#FFFFFF', borderRadius: '16px', padding: '28px',
            width: 'min(480px, 92vw)', boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            animation: 'fadeIn 0.18s ease-out'
          }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A' }}>Import Patients from Excel</div>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: '3px' }}>Upload .xlsx or .csv file</div>
              </div>
              <button onClick={() => setShowImport(false)}
                style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#F8F9FC', color: '#94A3B8', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#DC2626'; e.currentTarget.style.borderColor = '#FECACA' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#94A3B8'; e.currentTarget.style.borderColor = '#E2E8F0' }}
              >✕</button>
            </div>

            {/* Upload Area */}
            <div
              style={{ border: '2px dashed #C7D2FE', borderRadius: '12px', padding: '36px', textAlign: 'center', background: '#F8F9FC', cursor: 'pointer', transition: 'all 0.15s', marginBottom: '16px' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#EEF2FF'; e.currentTarget.style.borderColor = '#6366F1' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#F8F9FC'; e.currentTarget.style.borderColor = '#C7D2FE' }}
            >
              <div style={{ fontSize: '32px', color: '#6366F1', marginBottom: '8px' }}>📄</div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Drop your file here</div>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>or click to browse</div>
              <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>.xlsx, .csv supported</div>
            </div>

            {/* Column Mapping */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', marginBottom: '8px' }}>Column mapping</div>
              <div style={{ background: '#F8F9FC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '12px' }}>
                {[
                  ['Column A', 'Name'],
                  ['Column B', 'Phone'],
                  ['Column C', 'Email'],
                  ['Column D', 'Date of Birth'],
                ].map(([col, field]) => (
                  <div key={col} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '4px 0', color: '#64748B' }}>
                    <span>{col}</span>
                    <span style={{ color: '#6366F1', fontWeight: 600 }}>→ {field}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Import button */}
            <button
              onClick={handleImport}
              disabled={importing}
              style={{ width: '100%', background: importing ? '#818CF8' : '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '14px', fontWeight: 600, cursor: importing ? 'not-allowed' : 'pointer', transition: 'background 0.15s' }}
            >
              {importing ? 'Importing...' : 'Import 48 patients'}
            </button>
          </div>
        </div>
      )}

      {/* ── TOAST ── */}
      {toast.visible && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 99,
          background: '#FFFFFF', border: '1px solid #BBF7D0',
          color: '#059669', padding: '12px 18px', borderRadius: '10px',
          fontSize: '13px', fontWeight: 600,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          animation: 'fadeIn 0.2s ease-out',
          display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <span>✓</span> {toast.msg}
        </div>
      )}
    </ClientLayout>
  )
}

/* ─── small helper components ─── */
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

function FieldWrap({ label, children, error }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#374151', marginBottom: '5px' }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: '11px', color: '#DC2626', marginTop: '-8px', marginBottom: '10px' }}>{error}</div>}
    </div>
  )
}
