import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import Toast from '../../components/shared/Toast'
import { colors } from '../../styles/theme'

const mockBilling = [
  {id:1, client:"Dr. Amit Sharma", type:"doctor",
   plan:"pro", amount:2499, status:"paid",
   date:"2025-06-01", nextDue:"2025-07-01"},
  {id:2, client:"Glamour Salon", type:"salon",
   plan:"pro", amount:2499, status:"paid",
   date:"2025-06-01", nextDue:"2025-07-01"},
  {id:3, client:"Excel Coaching", type:"coaching",
   plan:"basic", amount:999, status:"trial",
   date:null, nextDue:"2025-06-15"},
  {id:4, client:"PhysioFit Clinic", type:"physio",
   plan:"pro", amount:2499, status:"due",
   date:"2025-05-01", nextDue:"2025-06-01"},
  {id:5, client:"Wellness Spa", type:"spa",
   plan:"premium", amount:3999, status:"paid",
   date:"2025-06-01", nextDue:"2025-07-01"},
  {id:6, client:"Dr. Priya Dental", type:"dental",
   plan:"premium", amount:3999, status:"trial",
   date:null, nextDue:"2025-06-19"},
  {id:7, client:"FitZone Gym", type:"gym",
   plan:"basic", amount:999, status:"paid",
   date:"2025-06-01", nextDue:"2025-07-01"},
]

export default function Billing() {
  const navigate = useNavigate()
  const [billingList, setBillingList] = useState(mockBilling)
  const [activeTab, setActiveTab] = useState('All')
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false })

  const showToast = (message, type = 'success') => {
    setToast({ message, type, visible: true })
  }

  const handleMarkPaid = (id) => {
    setBillingList(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'paid',
          date: new Date().toISOString().split('T')[0],
          nextDue: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      }
      return item
    }))
    showToast('Payment marked as received', 'success')
  }

  const handleDisable = (id) => {
    if (window.confirm("Are you sure you want to disable this client?")) {
      setBillingList(prev => prev.map(item => {
        if (item.id === id) {
          return { ...item, status: 'disabled' }
        }
        return item
      }))
      showToast('Client disabled', 'error')
    }
  }

  const handleConvertToPaid = (id, plan) => {
    const defaultAmount = plan === 'basic' ? 999 : plan === 'pro' ? 2499 : 3999
    setBillingList(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'paid',
          amount: defaultAmount,
          date: new Date().toISOString().split('T')[0],
          nextDue: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      }
      return item
    }))
    showToast('Converted to paid plan', 'success')
  }

  // 1. Stats derived from billingList
  const stats = useMemo(() => {
    let totalRevenue = 0
    let pendingDue = 0
    let activeSubs = 0
    let trialsEnding = 0

    billingList.forEach(item => {
      if (item.status === 'paid') {
        totalRevenue += item.amount
        activeSubs += 1
      } else if (item.status === 'due') {
        pendingDue += item.amount
      } else if (item.status === 'trial') {
        trialsEnding += 1
      }
    })

    return { totalRevenue, pendingDue, activeSubs, trialsEnding }
  }, [billingList])

  // 2. Count overdue (status = "due")
  const overdueCount = useMemo(() => {
    return billingList.filter(item => item.status === 'due').length
  }, [billingList])

  // 3. Filtered billing list
  const filteredBilling = useMemo(() => {
    if (activeTab === 'All') return billingList
    return billingList.filter(item => item.status.toLowerCase() === activeTab.toLowerCase())
  }, [billingList, activeTab])

  // 4. Revenue breakdown calculation
  const breakdown = useMemo(() => {
    const counts = { basic: 0, pro: 0, premium: 0 }
    const totals = { basic: 0, pro: 0, premium: 0 }

    billingList.forEach(item => {
      if (item.status === 'paid') {
        const p = item.plan.toLowerCase()
        if (counts[p] !== undefined) {
          counts[p] += 1
          totals[p] += item.amount
        }
      }
    })

    const grandTotal = totals.basic + totals.pro + totals.premium
    return { counts, totals, grandTotal }
  }, [billingList])

  return (
    <AdminLayout>
      <div style={{ paddingBottom: '40px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: colors.text }}>
            Billing & Payments
          </h1>
          <p style={{ fontSize: '13px', color: colors.text2, marginTop: '4px' }}>
            Track all client payments and subscriptions
          </p>
        </div>

        {/* Overdue Banner */}
        {overdueCount > 0 && (
          <div style={{
            background: '#ff6b6b10',
            border: '1px solid #ff6b6b30',
            color: '#ff6b6b',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '20px',
            fontSize: '13px',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>⚠</span>
            <span>{overdueCount} payment(s) overdue. Auto-disable in 7 days.</span>
          </div>
        )}

        {/* Stats Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '28px'
        }}>
          {/* Revenue Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '18px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Total Revenue</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: colors.green, marginTop: '8px' }}>₹{stats.totalRevenue.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>This month (paid)</div>
            <div style={{ position: 'absolute', right: '16px', bottom: '16px', fontSize: '24px', opacity: 0.15, color: colors.green }}>💰</div>
          </div>

          {/* Pending Due Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '18px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Pending / Due</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: colors.coral, marginTop: '8px' }}>₹{stats.pendingDue.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>Awaiting payments</div>
            <div style={{ position: 'absolute', right: '16px', bottom: '16px', fontSize: '24px', opacity: 0.15, color: colors.coral }}>⏰</div>
          </div>

          {/* Active Subscriptions Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '18px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Active Subscriptions</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: colors.purple, marginTop: '8px' }}>{stats.activeSubs}</div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>Paid client spaces</div>
            <div style={{ position: 'absolute', right: '16px', bottom: '16px', fontSize: '24px', opacity: 0.15, color: colors.purple }}>⚡</div>
          </div>

          {/* Trials Ending Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '18px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Trials Ending Soon</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: colors.amber, marginTop: '8px' }}>{stats.trialsEnding}</div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>Active trials</div>
            <div style={{ position: 'absolute', right: '16px', bottom: '16px', fontSize: '24px', opacity: 0.15, color: colors.amber }}>🌱</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '20px'
        }}>
          {['All', 'Paid', 'Due', 'Trial'].map(tab => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  background: isActive ? '#7b6ef6' : 'transparent',
                  color: isActive ? '#ffffff' : '#8892aa',
                  border: isActive ? '1px solid #7b6ef6' : '1px solid #222d45',
                  outline: 'none'
                }}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Billing Table Card */}
        <div style={{
          background: colors.bg2,
          border: `1px solid ${colors.border}`,
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '28px'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                {['Client', 'Plan', 'Amount', 'Payment Date', 'Next Due', 'Status', 'Actions'].map((h, idx) => (
                  <th key={idx} style={{
                    padding: '12px 18px',
                    textAlign: 'left',
                    fontSize: '10px',
                    color: colors.text3,
                    textTransform: 'uppercase',
                    letterSpacing: '0.6px',
                    fontWeight: 600,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredBilling.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{
                    padding: '30px',
                    textAlign: 'center',
                    fontSize: '13px',
                    color: colors.text2
                  }}>
                    No clients found in this category.
                  </td>
                </tr>
              ) : (
                filteredBilling.map((item, idx) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: idx < filteredBilling.length - 1 ? `1px solid ${colors.border}` : 'none',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#151b29'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    {/* Client name + Business type badge */}
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: colors.text }}>{item.client}</span>
                        <div style={{ alignSelf: 'flex-start' }}>
                          <Badge label={item.type} />
                        </div>
                      </div>
                    </td>

                    {/* Plan */}
                    <td style={{ padding: '14px 18px' }}>
                      <Badge label={item.plan} />
                    </td>

                    {/* Amount */}
                    <td style={{ padding: '14px 18px', fontSize: '13px', fontWeight: 600, color: colors.text }}>
                      ₹{item.amount.toLocaleString('en-IN')}
                    </td>

                    {/* Payment Date */}
                    <td style={{ padding: '14px 18px', fontSize: '12.5px', color: colors.text2 }}>
                      {item.date ? item.date : '—'}
                    </td>

                    {/* Next Due */}
                    <td style={{ padding: '14px 18px', fontSize: '12.5px', color: colors.text2 }}>
                      {item.nextDue}
                    </td>

                    {/* Status badge */}
                    <td style={{ padding: '14px 18px' }}>
                      <Badge label={item.status} />
                    </td>

                    {/* Actions buttons */}
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {item.status === 'due' && (
                          <>
                            <Button variant="success" size="sm" onClick={() => handleMarkPaid(item.id)}>
                              Mark Paid
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => handleDisable(item.id)}>
                              Disable
                            </Button>
                          </>
                        )}
                        {item.status === 'paid' && (
                          <Button variant="ghost" size="sm" onClick={() => navigate(`/clients/${item.id}`)}>
                            View
                          </Button>
                        )}
                        {item.status === 'trial' && (
                          <Button variant="ghost" size="sm" onClick={() => handleConvertToPaid(item.id, item.plan)}>
                            Convert to Paid
                          </Button>
                        )}
                        {item.status === 'disabled' && (
                          <span style={{ fontSize: '11px', color: colors.text3, fontStyle: 'italic' }}>Account disabled</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Revenue Summary Card */}
        <div style={{
          background: '#111520',
          border: '1px solid #222d45',
          borderRadius: '12px',
          padding: '20px',
          marginTop: '16px'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: 'bold',
            color: colors.text,
            marginBottom: '16px',
            borderBottom: '1px solid #222d45',
            paddingBottom: '12px'
          }}>
            Monthly Revenue Breakdown
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Basic Row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #222d45'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '120px' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: colors.text }}>Basic (₹999)</span>
                <span style={{ fontSize: '11px', color: '#8892aa' }}>{breakdown.counts.basic} clients</span>
              </div>
              <div style={{ flex: 1, margin: '0 24px', height: '6px', background: '#222d45', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  width: `${breakdown.grandTotal > 0 ? (breakdown.totals.basic / breakdown.grandTotal) * 100 : 0}%`,
                  height: '100%',
                  background: colors.blue,
                  borderRadius: '3px',
                  transition: 'width 0.5s ease-out'
                }} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: colors.blue, width: '100px', textAlign: 'right' }}>
                ₹{breakdown.totals.basic.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Pro Row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #222d45'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '120px' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: colors.text }}>Pro (₹2,499)</span>
                <span style={{ fontSize: '11px', color: '#8892aa' }}>{breakdown.counts.pro} clients</span>
              </div>
              <div style={{ flex: 1, margin: '0 24px', height: '6px', background: '#222d45', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  width: `${breakdown.grandTotal > 0 ? (breakdown.totals.pro / breakdown.grandTotal) * 100 : 0}%`,
                  height: '100%',
                  background: colors.purple,
                  borderRadius: '3px',
                  transition: 'width 0.5s ease-out'
                }} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: colors.purple, width: '100px', textAlign: 'right' }}>
                ₹{breakdown.totals.pro.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Premium Row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #222d45'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '120px' }}>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: colors.text }}>Premium (₹3,999)</span>
                <span style={{ fontSize: '11px', color: '#8892aa' }}>{breakdown.counts.premium} clients</span>
              </div>
              <div style={{ flex: 1, margin: '0 24px', height: '6px', background: '#222d45', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  width: `${breakdown.grandTotal > 0 ? (breakdown.totals.premium / breakdown.grandTotal) * 100 : 0}%`,
                  height: '100%',
                  background: colors.amber,
                  borderRadius: '3px',
                  transition: 'width 0.5s ease-out'
                }} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: colors.amber, width: '100px', textAlign: 'right' }}>
                ₹{breakdown.totals.premium.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Total Row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '120px' }}>
                <span style={{ fontSize: '15px', fontWeight: 'bold', color: colors.green }}>Total</span>
                <span style={{ fontSize: '11px', color: '#8892aa' }}>
                  {breakdown.counts.basic + breakdown.counts.pro + breakdown.counts.premium} active clients
                </span>
              </div>
              <div style={{ flex: 1, margin: '0 24px' }} />
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: colors.green, width: '100px', textAlign: 'right' }}>
                ₹{breakdown.grandTotal.toLocaleString('en-IN')}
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
    </AdminLayout>
  )
}
