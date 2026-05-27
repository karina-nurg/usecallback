import { memo } from 'react'

function Button({ active = false, onClick, children, type = 'button' }) {
  return (
    <button
      type={type}
      className={`btn ${active ? 'btn-active' : ''}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {children}
    </button>
  )
}

export default memo(Button)
