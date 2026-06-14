const map = {
  active:   '#3ecf8e', paid:     '#3ecf8e',
  disabled: '#ff6b6b', due:      '#ff6b6b',
  trial:    '#f5a623', pending:  '#f5a623',
  doctor:   '#4da6ff',
  salon:    '#00c9a7', spa:      '#00c9a7',
  coaching: '#f5a623',
  physio:   '#7b6ef6', gym:      '#7b6ef6', dental: '#7b6ef6',
  pro:      '#7b6ef6',
  basic:    '#4da6ff',
  premium:  '#f5a623',
}
const DEFAULT = '#8892aa'

export default function Badge({ label, type }) {
  const key = (label ?? type ?? '').toString().toLowerCase()
  const color = map[key] ?? DEFAULT
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '2px 10px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'capitalize',
      background: color + '1a',
      color,
    }}>
      {label ?? type}
    </span>
  )
}
