export default function Toggle({ on, onToggle, disabled = false }) {
  return (
    <div
      onClick={() => !disabled && onToggle(!on)}
      style={{
        position: 'relative',
        width: '40px', height: '22px',
        borderRadius: '11px',
        background: disabled ? '#1e263a' : on ? '#7b6ef6' : '#2d3d5c',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s',
        flexShrink: 0,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <span style={{
        position: 'absolute',
        top: '3px',
        left: on ? '21px' : '3px',
        width: '16px', height: '16px',
        borderRadius: '50%',
        background: '#fff',
        transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }} />
    </div>
  )
}
