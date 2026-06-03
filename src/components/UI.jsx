// ============================================================
//  components/UI.jsx  –  reusable shared components
// ============================================================
import { useState } from 'react'

/* ---------- style tokens ---------- */
export const C = {
  pink:   '#ff4d8d',
  pinkL:  '#ff80b5',
  bg:     '#fff5fb',
  card:   '#ffffff',
  soft:   '#ffeef6',
  border: '#ffd6ec',
  text:   '#222',
  sub:    '#888',
  green:  '#22c55e',
  red:    '#ef4444',
  blue:   '#3b82f6',
  orange: '#f97316',
  purple: '#a855f7',
}

export const s = {
  input: {
    width: '100%', padding: '12px 18px', borderRadius: 50,
    border: `1.5px solid ${C.border}`, fontSize: 14, outline: 'none',
    marginBottom: 12, background: C.card, fontFamily: 'Nunito, sans-serif',
  },
  btnPrimary: {
    width: '100%', padding: '13px', borderRadius: 50, border: 'none',
    cursor: 'pointer', background: `linear-gradient(90deg,${C.pink},${C.pinkL})`,
    color: '#fff', fontWeight: 800, fontSize: 15, marginBottom: 12,
    fontFamily: 'Nunito, sans-serif',
  },
  btnSm: {
    padding: '8px 0', borderRadius: 50, border: 'none', cursor: 'pointer',
    fontWeight: 700, fontSize: 13, fontFamily: 'Nunito, sans-serif',
  },
  card: {
    background: C.card, borderRadius: 20,
    boxShadow: '0 4px 20px rgba(255,77,141,0.10)', padding: 20,
  },
}

/* ---------- Badge ---------- */
export function Badge({ children, color = 'pink' }) {
  const map = { pink: C.pink, green: C.green, blue: C.blue, orange: C.orange, red: C.red, purple: C.purple, gray: '#888' }
  return (
    <span style={{ background: map[color] || C.pink, color: '#fff', borderRadius: 20, padding: '2px 10px', fontSize: 12, fontWeight: 700 }}>
      {children}
    </span>
  )
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: C.card, borderRadius: 24, padding: 24, width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#bbb' }}>✕</button>
        <h3 style={{ margin: '0 0 16px', color: C.pink, fontSize: 20, fontWeight: 900 }}>{title}</h3>
        {children}
      </div>
    </div>
  )
}

/* ---------- Toast ---------- */
export function Toast({ msg }) {
  if (!msg) return null
  return (
    <div style={{ position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)', background: '#222', color: '#fff', borderRadius: 50, padding: '10px 28px', fontSize: 14, zIndex: 3000, whiteSpace: 'nowrap', boxShadow: '0 4px 20px rgba(0,0,0,0.25)' }}>
      {msg}
    </div>
  )
}

/* ---------- useToast hook ---------- */
export function useToast() {
  const [msg, setMsg] = useState('')
  const show = (m, ms = 2500) => { setMsg(m); setTimeout(() => setMsg(''), ms) }
  return [msg, show]
}

/* ---------- StarRating ---------- */
export function StarRating({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} onClick={() => onChange && onChange(n)}
          style={{ cursor: onChange ? 'pointer' : 'default', fontSize: 20, color: n <= value ? '#f59e0b' : '#ddd', lineHeight: 1 }}>
          ★
        </span>
      ))}
    </div>
  )
}

/* ---------- TopBar ---------- */
export function TopBar({ title, badge, badgeColor, user, onLogout, extra }) {
  return (
    <div style={{ background: C.card, padding: '12px 16px', boxShadow: '0 2px 12px rgba(255,77,141,0.10)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 900, fontSize: 18, color: C.pink }}>{title}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {badge && <Badge color={badgeColor}>{badge}</Badge>}
          {user && <span style={{ fontSize: 12, color: C.sub }}>{user.username}</span>}
          <button onClick={onLogout} style={{ background: C.soft, border: 'none', borderRadius: 50, padding: '5px 14px', color: C.pink, fontWeight: 700, cursor: 'pointer', fontSize: 12 }}>Keluar</button>
        </div>
      </div>
      {extra}
    </div>
  )
}
