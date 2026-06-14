import { useEffect, useState } from 'react'

const TYPE_STYLE = {
  success: {
    background: '#3ecf8e15',
    border: '1px solid #3ecf8e44',
    color: '#3ecf8e',
    prefix: '✓ ',
  },
  error: {
    background: '#ff6b6b15',
    border: '1px solid #ff6b6b44',
    color: '#ff6b6b',
    prefix: '✗ ',
  },
}

export default function Toast({ message, type = 'success', visible, onHide }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
      const t = setTimeout(() => {
        setShow(false)
        onHide?.()
      }, 3000)
      return () => clearTimeout(t)
    }
  }, [visible, message])

  if (!show) return null

  const s = TYPE_STYLE[type] ?? TYPE_STYLE.success

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 100,
      background: s.background,
      border: s.border,
      color: s.color,
      padding: '12px 20px',
      borderRadius: '10px',
      fontSize: '13px',
      fontWeight: 500,
      boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
      animation: 'toastIn 0.2s ease',
    }}>
      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {s.prefix}{message}
    </div>
  )
}
