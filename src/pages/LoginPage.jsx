// ============================================================
//  pages/LoginPage.jsx
// ============================================================
import { useState } from 'react'
import { accounts, VIP_KEYS } from '../store.js'
import { s, C } from '../components/UI.jsx'

export default function LoginPage({ onLogin }) {
  const [tab, setTab]         = useState('user')
  const [username, setUsername] = useState('')
  const [key1, setKey1]       = useState('')
  const [key2, setKey2]       = useState('')
  const [vipKey, setVipKey]   = useState('')
  const [error, setError]     = useState('')

  const loginStaff = () => {
    setError('')
    const found = accounts.find(a => a.username === username && a.key1 === key1 && a.key2 === key2)
    if (!found)                      return setError('Username atau key salah!')
    if (found.status === 'kicked')   return setError('Akun kamu di-kick oleh owner.')
    if (found.status === 'pending')  return setError('Akun masih pending, tunggu diaktifkan.')
    onLogin(found)
  }

  const loginUser = () => {
    const isVip = VIP_KEYS.includes(vipKey.trim())
    onLogin({ id: Date.now(), username: username.trim() || 'Guest', role: isVip ? 'vip' : 'user', status: 'active' })
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#ff9ecd,#ffb3d9,#ffd6ec)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#fff', borderRadius: 28, padding: 32, width: '100%', maxWidth: 380, boxShadow: '0 20px 60px rgba(255,77,141,0.25)' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 52, marginBottom: 6 }}>🌸</div>
          <h1 style={{ color: C.pink, fontSize: 28, fontWeight: 900 }}>JakSky App</h1>
          <p style={{ color: '#bbb', fontSize: 13, marginTop: 4 }}>Platform Konten Premium</p>
        </div>

        {/* Tab switch */}
        <div style={{ display: 'flex', gap: 8, background: C.soft, borderRadius: 50, padding: 4, marginBottom: 20 }}>
          {['user', 'staff'].map(t => (
            <button key={t} onClick={() => { setTab(t); setError('') }}
              style={{ flex: 1, padding: '10px 0', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: 13, transition: 'all .2s', background: tab === t ? C.pink : 'transparent', color: tab === t ? '#fff' : C.pink }}>
              {t === 'user' ? '👤 User' : '🔑 Staff'}
            </button>
          ))}
        </div>

        {tab === 'user' ? (
          <>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username (opsional)" style={s.input} />
            <input value={vipKey}   onChange={e => setVipKey(e.target.value)}   placeholder="Key VIP (kosongkan jika gratisan)" style={s.input} />
            <p style={{ fontSize: 12, color: '#bbb', textAlign: 'center', marginBottom: 14 }}>
              Tanpa key = user gratis &nbsp;·&nbsp; Punya key = akses VIP 👑
            </p>
            <button onClick={loginUser} style={s.btnPrimary}>Masuk</button>
          </>
        ) : (
          <>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username"  style={s.input} />
            <input value={key1}     onChange={e => setKey1(e.target.value)}     placeholder="Key 1" type="password" style={s.input} />
            <input value={key2}     onChange={e => setKey2(e.target.value)}     placeholder="Key 2" type="password" style={s.input} />
            {error && <p style={{ color: C.red, fontSize: 13, marginBottom: 12, textAlign: 'center' }}>{error}</p>}
            <button onClick={loginStaff} style={s.btnPrimary}>Login Staff</button>
          </>
        )}

        <p style={{ textAlign: 'center', fontSize: 11, color: '#ccc', marginTop: 4 }}>
          Staff? Hubungi owner untuk mendapatkan key.
        </p>
      </div>
    </div>
  )
}
