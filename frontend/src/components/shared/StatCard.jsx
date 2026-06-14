export default function StatCard({ icon, label, value, sub, subColor, accentColor }) {
  return (
    <div style={{
      background: '#111520',
      border: '1px solid #222d45',
      borderRadius: '14px',
      padding: '18px',
    }}>
      <div style={{
        width: '36px', height: '36px',
        borderRadius: '8px',
        background: (accentColor ?? '#8892aa') + '26',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '16px',
        marginBottom: '10px',
      }}>
        {icon}
      </div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: '#e4e8f4', lineHeight: 1.2 }}>
        {value}
      </div>
      <div style={{ fontSize: '11px', color: '#8892aa', marginTop: '2px' }}>
        {label}
      </div>
      {sub && (
        <div style={{ fontSize: '11px', color: subColor ?? '#8892aa', marginTop: '6px', fontWeight: 500 }}>
          {sub}
        </div>
      )}
    </div>
  )
}
