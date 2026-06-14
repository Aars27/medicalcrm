import AdminLayout from '../../components/layout/AdminLayout'
import Badge from '../../components/shared/Badge'
import Button from '../../components/shared/Button'
import { colors } from '../../styles/theme'

const monthlyData = [
  {month:"Jan", clients:8, messages:3200, revenue:18000},
  {month:"Feb", clients:10, messages:4100, revenue:22000},
  {month:"Mar", clients:12, messages:5300, revenue:28000},
  {month:"Apr", clients:15, messages:6800, revenue:34000},
  {month:"May", clients:19, messages:9200, revenue:44000},
  {month:"Jun", clients:24, messages:12400, revenue:52400},
]

const clientTypeData = [
  {type:"Doctor", count:9, color:"#4da6ff"},
  {type:"Salon", count:6, color:"#00c9a7"},
  {type:"Coaching", count:5, color:"#f5a623"},
  {type:"Physio", count:4, color:"#7b6ef6"},
]

const topClients = [
  {rank: 1, name: "Wellness Spa", type: "spa", messages: 1540, plan: "premium", status: "paid", color: "#ffd700"},
  {rank: 2, name: "Dr. Amit Sharma", type: "doctor", messages: 1240, plan: "pro", status: "paid", color: "#c0c0c0"},
  {rank: 3, name: "Glamour Salon", type: "salon", messages: 890, plan: "pro", status: "paid", color: "#cd7f32"},
  {rank: 4, name: "PhysioFit Clinic", type: "physio", messages: 670, plan: "pro", status: "due", color: colors.text2},
  {rank: 5, name: "Dr. Priya Dental", type: "dental", messages: 380, plan: "premium", status: "trial", color: colors.text2},
]

export default function Reports() {
  const handleExport = (format) => {
    alert(`Exporting platform reports as ${format}...`)
  }

  return (
    <AdminLayout>
      <div style={{ paddingBottom: '40px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, color: colors.text }}>
              Reports & Analytics
            </h1>
            <p style={{ fontSize: '13px', color: colors.text2, marginTop: '4px' }}>
              Platform growth and performance overview
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="ghost" onClick={() => handleExport('PDF')}>Export PDF</Button>
            <Button variant="primary" onClick={() => handleExport('Excel')}>Export Excel</Button>
          </div>
        </div>

        {/* Growth Stats Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '28px'
        }}>
          {/* Total Clients Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Total Clients</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, color: colors.text }}>24</span>
              <span style={{ fontSize: '12px', color: colors.green, fontWeight: 600 }}>↑ 200%</span>
            </div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>since January (8 clients)</div>
          </div>

          {/* Total Messages Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Total Messages Sent</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, color: colors.text }}>41,000+</span>
              <span style={{ fontSize: '12px', color: colors.green, fontWeight: 600 }}>↑ 287%</span>
            </div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>since January (3,200 messages)</div>
          </div>

          {/* Total Revenue Card */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <div style={{ fontSize: '11px', color: colors.text2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Total Revenue</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, color: colors.text }}>₹1,98,400</span>
              <span style={{ fontSize: '12px', color: colors.green, fontWeight: 600 }}>↑ 191%</span>
            </div>
            <div style={{ fontSize: '11px', color: colors.text3, marginTop: '4px' }}>since January (₹18,000)</div>
          </div>
        </div>

        {/* Charts Section (2 Columns) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '28px'
        }}>
          {/* Monthly Client Growth Chart */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: colors.text, marginBottom: '24px' }}>
              Monthly Client Growth
            </h3>
            
            {/* Chart Area */}
            <div style={{ display: 'flex', height: '220px', position: 'relative' }}>
              
              {/* Y Axis Labels */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '180px',
                width: '24px',
                fontSize: '11px',
                color: colors.text3,
                textAlign: 'right',
                paddingRight: '8px',
                borderRight: `1px solid ${colors.border}`
              }}>
                <span>25</span>
                <span>20</span>
                <span>15</span>
                <span>10</span>
                <span>5</span>
                <span>0</span>
              </div>

              {/* Gridlines & Bars container */}
              <div style={{
                flex: 1,
                height: '180px',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                paddingLeft: '10px'
              }}>
                {/* Horizontal Gridlines */}
                {[0, 20, 40, 60, 80, 100].map((top, idx) => (
                  <div key={idx} style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${top}%`,
                    borderTop: `1px dashed ${colors.border}55`,
                    zIndex: 1
                  }} />
                ))}

                {/* Bars */}
                {monthlyData.map((d) => {
                  const percent = (d.clients / 25) * 100
                  return (
                    <div
                      key={d.month}
                      className="chart-bar-container"
                      style={{
                        width: '32px',
                        height: `${percent}%`,
                        position: 'relative',
                        zIndex: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        cursor: 'pointer'
                      }}
                    >
                      {/* Tooltip on hover */}
                      <div className="chart-tooltip" style={{
                        position: 'absolute',
                        top: '-28px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: colors.bg4,
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                        fontSize: '10.5px',
                        fontWeight: 600,
                        padding: '2px 6px',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                        opacity: 0,
                        transition: 'opacity 0.15s ease'
                      }}>
                        {d.clients} clients
                      </div>

                      {/* Bar fill */}
                      <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to top, #7b6ef699, #7b6ef6)',
                        borderRadius: '4px 4px 0 0',
                        boxShadow: '0 2px 10px rgba(123, 110, 246, 0.2)',
                        transition: 'opacity 0.15s ease'
                      }} />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* X Axis labels */}
            <div style={{
              display: 'flex',
              paddingLeft: '24px',
              justifyContent: 'space-around',
              marginTop: '8px',
              fontSize: '11px',
              color: colors.text2,
              fontWeight: 500
            }}>
              {monthlyData.map(d => (
                <span key={d.month} style={{ width: '32px', textAlign: 'center' }}>{d.month}</span>
              ))}
            </div>
          </div>

          {/* Monthly Messages Sent Chart */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: colors.text, marginBottom: '24px' }}>
              Monthly Messages Sent
            </h3>
            
            {/* Chart Area */}
            <div style={{ display: 'flex', height: '220px', position: 'relative' }}>
              
              {/* Y Axis Labels */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '180px',
                width: '24px',
                fontSize: '11px',
                color: colors.text3,
                textAlign: 'right',
                paddingRight: '8px',
                borderRight: `1px solid ${colors.border}`
              }}>
                <span>15k</span>
                <span>12k</span>
                <span>9k</span>
                <span>6k</span>
                <span>3k</span>
                <span>0</span>
              </div>

              {/* Gridlines & Bars container */}
              <div style={{
                flex: 1,
                height: '180px',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                paddingLeft: '10px'
              }}>
                {/* Horizontal Gridlines */}
                {[0, 20, 40, 60, 80, 100].map((top, idx) => (
                  <div key={idx} style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${top}%`,
                    borderTop: `1px dashed ${colors.border}55`,
                    zIndex: 1
                  }} />
                ))}

                {/* Bars */}
                {monthlyData.map((d) => {
                  const percent = (d.messages / 15000) * 100
                  return (
                    <div
                      key={d.month}
                      className="chart-bar-container"
                      style={{
                        width: '32px',
                        height: `${percent}%`,
                        position: 'relative',
                        zIndex: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        cursor: 'pointer'
                      }}
                    >
                      {/* Tooltip on hover */}
                      <div className="chart-tooltip" style={{
                        position: 'absolute',
                        top: '-28px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: colors.bg4,
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                        fontSize: '10.5px',
                        fontWeight: 600,
                        padding: '2px 6px',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                        opacity: 0,
                        transition: 'opacity 0.15s ease'
                      }}>
                        {d.messages.toLocaleString()}
                      </div>

                      {/* Bar fill */}
                      <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to top, #00c9a799, #00c9a7)',
                        borderRadius: '4px 4px 0 0',
                        boxShadow: '0 2px 10px rgba(0, 201, 167, 0.2)',
                        transition: 'opacity 0.15s ease'
                      }} />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* X Axis labels */}
            <div style={{
              display: 'flex',
              paddingLeft: '24px',
              justifyContent: 'space-around',
              marginTop: '8px',
              fontSize: '11px',
              color: colors.text2,
              fontWeight: 500
            }}>
              {monthlyData.map(d => (
                <span key={d.month} style={{ width: '32px', textAlign: 'center' }}>{d.month}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic style for tooltips */}
        <style>{`
          .chart-bar-container:hover .chart-tooltip {
            opacity: 1 !important;
          }
          .chart-bar-container:hover div:last-child {
            opacity: 0.8;
          }
        `}</style>

        {/* Two Column Layout (Revenue Table + Clients Type Donut) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '20px',
          marginBottom: '28px'
        }}>
          {/* Revenue by Month Table */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            overflow: 'hidden'
          }}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${colors.border}` }}>
              <span style={{ fontSize: '13.5px', fontWeight: 600, color: colors.text }}>Revenue by Month</span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                  {['Month', 'Clients', 'Messages', 'Revenue'].map((h, idx) => (
                    <th key={idx} style={{
                      padding: '12px 18px',
                      textAlign: 'left',
                      fontSize: '10.5px',
                      color: colors.text3,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontWeight: 600,
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((d, idx) => {
                  const isJune = d.month === 'Jun'
                  return (
                    <tr
                      key={d.month}
                      style={{
                        background: isJune ? '#7b6ef612' : (idx % 2 === 0 ? colors.bg3 + '40' : 'transparent'),
                        borderBottom: idx < monthlyData.length - 1 ? `1px solid ${colors.border}` : 'none',
                        color: isJune ? colors.purple : colors.text,
                        fontWeight: isJune ? 600 : 400
                      }}
                    >
                      <td style={{ padding: '12px 18px', fontSize: '13px' }}>{d.month}</td>
                      <td style={{ padding: '12px 18px', fontSize: '13px' }}>{d.clients}</td>
                      <td style={{ padding: '12px 18px', fontSize: '13px' }}>{d.messages.toLocaleString()}</td>
                      <td style={{ padding: '12px 18px', fontSize: '13px', color: isJune ? colors.purple : colors.text }}>
                        ₹{d.revenue.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Clients by Business Type Donut Chart */}
          <div style={{
            background: colors.bg2,
            border: `1px solid ${colors.border}`,
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 style={{ fontSize: '13.5px', fontWeight: 600, color: colors.text, marginBottom: '20px' }}>
              Clients by Business Type
            </h3>

            {/* Donut graphic & Details row */}
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flex: 1 }}>
              {/* Donut representation via conic gradient CSS */}
              <div style={{
                position: 'relative',
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'conic-gradient(#4da6ff 0% 37.5%, #00c9a7 37.5% 62.5%, #f5a623 62.5% 83.3%, #7b6ef6 83.3% 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
              }}>
                {/* Donut center cutout */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: '#111520', // colors.bg2
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: colors.text }}>24</span>
                  <span style={{ fontSize: '9px', color: colors.text3, textTransform: 'uppercase', fontWeight: 600 }}>Clients</span>
                </div>
              </div>

              {/* Types list with percents */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {clientTypeData.map((item, idx) => {
                  const percentage = Math.round((item.count / 24) * 100)
                  return (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: colors.text2 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                          {item.type}
                        </span>
                        <span>{item.count} ({percentage}%)</span>
                      </div>
                      {/* Percent bar */}
                      <div style={{ width: '100%', height: '4px', background: colors.border, borderRadius: '2px' }}>
                        <div style={{ width: `${percentage}%`, height: '100%', background: item.color, borderRadius: '2px' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div style={{
              borderTop: `1px solid ${colors.border}`,
              paddingTop: '12px',
              marginTop: '16px',
              textAlign: 'center',
              fontSize: '11.5px',
              color: colors.text3,
              fontWeight: 500
            }}>
              Total = 24 registered clients
            </div>
          </div>
        </div>

        {/* Top Performers Table */}
        <div style={{
          background: colors.bg2,
          border: `1px solid ${colors.border}`,
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${colors.border}` }}>
            <span style={{ fontSize: '13.5px', fontWeight: 600, color: colors.text }}>Top Clients by Message Volume</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                {['Rank', 'Client', 'Type', 'Messages', 'Plan', 'Status'].map((h, idx) => (
                  <th key={idx} style={{
                    padding: '12px 18px',
                    textAlign: 'left',
                    fontSize: '10.5px',
                    color: colors.text3,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    fontWeight: 600,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topClients.map((client, idx) => {
                const isRanked = client.rank <= 3
                return (
                  <tr
                    key={client.rank}
                    style={{
                      borderBottom: idx < topClients.length - 1 ? `1px solid ${colors.border}` : 'none',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#151b29'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    {/* Rank with Gold/Silver/Bronze crown indicator */}
                    <td style={{ padding: '14px 18px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        fontSize: '12px',
                        fontWeight: 700,
                        background: isRanked ? client.color + '22' : 'transparent',
                        color: client.color,
                        border: isRanked ? `1px solid ${client.color}44` : 'none'
                      }}>
                        {client.rank}
                      </span>
                    </td>
                    
                    {/* Client Name */}
                    <td style={{ padding: '14px 18px', fontSize: '13px', fontWeight: 600, color: colors.text }}>
                      {client.name}
                    </td>

                    {/* Type Badge */}
                    <td style={{ padding: '14px 18px' }}>
                      <Badge label={client.type} />
                    </td>

                    {/* Message Count */}
                    <td style={{ padding: '14px 18px', fontSize: '13px', fontWeight: 600, color: colors.text }}>
                      {client.messages.toLocaleString()}
                    </td>

                    {/* Plan Badge */}
                    <td style={{ padding: '14px 18px' }}>
                      <Badge label={client.plan} />
                    </td>

                    {/* Status Badge */}
                    <td style={{ padding: '14px 18px' }}>
                      <Badge label={client.status} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

      </div>
    </AdminLayout>
  )
}
