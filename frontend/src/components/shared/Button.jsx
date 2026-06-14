const variants = {
  primary: { background: '#7b6ef6', color: '#ffffff', border: 'none' },
  ghost:   { background: 'transparent', color: '#8892aa', border: '1px solid #222d45' },
  danger:  { background: '#ff6b6b15', color: '#ff6b6b', border: '1px solid #ff6b6b22' },
  success: { background: '#3ecf8e15', color: '#3ecf8e', border: '1px solid #3ecf8e22' },
}
const sizes = {
  sm: { padding: '5px 10px',  fontSize: '11px' },
  md: { padding: '8px 16px',  fontSize: '12.5px' },
  lg: { padding: '11px 28px', fontSize: '14px' },
}

export default function Button({
  children, onClick,
  variant = 'primary', size = 'md', disabled = false,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...(variants[variant] ?? variants.primary),
        ...(sizes[size] ?? sizes.md),
        borderRadius: '8px',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.15s',
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      {children}
    </button>
  )
}
