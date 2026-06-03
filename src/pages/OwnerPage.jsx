// ============================================================
//  pages/OwnerPage.jsx  –  buat akun, kick, pending, hapus
// ============================================================
import { useState } from 'react'
import { accounts, addAccount, updateAccount, deleteAccount } from '../store.js'
import { C, s, Badge, TopBar, Toast, useToast } from '../components/UI.jsx'

const emptyForm = { username: '', key1: '', key2: '', role: 'admin' }

export default function OwnerPage({ user, onLogout }) {
  const [list, setList]    = useState([...accounts])
  const [form, setForm]    = useState({ ...emptyForm })
  const [toast, showToast] = useToast()
  const [tab, setTab]      = useState('buat')
  const [showKey, setShowKey] = useState({})

  const refresh = () => setList([...accounts])

  const handleCreate = () => {
    if (!form.username.trim() || !form.key1.trim() || !form.key2.trim())
      return showToast('⚠️ Semua field wajib diisi!')
    if (accounts.find(a => a.username === form.username))
      return showToast('⚠️ Username sudah ada!')
    addAccount({ ...form })
    setForm({ ...emptyForm })
    refresh()
    showToast('✅ Akun dibuat! Status: pending')
    setTab('daftar')
  }

  const setStatus = (id, status) => { updateAccount(id, { status }); refresh(); showToast(`Status diubah → ${status}`) }

  const handleDelete = (id) => {
    if (!window.confirm('Hapus akun ini?')) return
    deleteAccount(id)
    refresh()
    showToast('🗑️ Akun dihapus.')
  }

  const roleColor  = { owner: 'pink', admin: 'blue', moderator: 'green' }
  const statusColor = { active: 'green', kicked: 'red', pending: 'orange' }

  const stats = {
    total:   list.length,
    active:  list.filter(a => a.status === 'active').length,
    kicked:  list.filter(a => a.status === 'kicked').length,
    pending: list.filter(a => a.status === 'pending').length,
  }

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(180deg,${C.border},${C.bg})` }}>
      <Toast msg={toast} />
      <TopBar title="👑 Owner Panel" badge="Owner" badgeColor="pink" user={user} onLogout={onLogout}
        extra={
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {['buat', 'daftar'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ padding: '7px 20px', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13, background: tab === t ? C.pink : C.soft, color: tab === t ? '#fff' : C.pink }}>
                {t === 'buat' ? '➕ Buat Akun' : `👥 Daftar (${list.length})`}
              </button>
            ))}
          </div>
        }
      />

      <div style={{ padding: 16 }}>

        {/* -------- STATS -------- */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 16 }}>
          {[['Total', stats.total, C.pink], ['Aktif', stats.active, C.green], ['Kicked', stats.kicked, C.red], ['Pending', stats.pending, '#f97316']].map(([label, val, color]) => (
            <div key={label} style={{ background: C.card, borderRadius: 14, padding: '10px 6px', textAlign: 'center', boxShadow: '0 2px 10px rgba(255,77,141,0.08)' }}>
              <p style={{ fontSize: 22, fontWeight: 900, color }}>{val}</p>
              <p style={{ fontSize: 10, color: C.sub, fontWeight: 700 }}>{label}</p>
            </div>
          ))}
        </div>

        {/* -------- BUAT AKUN -------- */}
        {tab === 'buat' && (
          <div style={s.card}>
            <h3 style={{ margin: '0 0 16px', color: C.pink, fontWeight: 900, fontSize: 18 }}>Buat Akun Baru</h3>
            <label style={lbl}>Nama Akun *</label>
            <input value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} placeholder="Username unik" style={s.input} />
            <label style={lbl}>Key 1 *</label>
            <input value={form.key1}     onChange={e => setForm(f => ({ ...f, key1: e.target.value }))}     placeholder="Key pertama" type="password" style={s.input} />
            <label style={lbl}>Key 2 *</label>
            <input value={form.key2}     onChange={e => setForm(f => ({ ...f, key2: e.target.value }))}     placeholder="Key kedua"  type="password" style={s.input} />
            <label style={lbl}>Role</label>
            <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              style={{ ...s.input, cursor: 'pointer', appearance: 'auto' }}>
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
            </select>
            <p style={{ fontSize: 12, color: C.sub, marginBottom: 14 }}>
              ⚠️ Akun baru otomatis <strong>pending</strong>. Aktifkan manual setelah dibuat.
            </p>
            <button onClick={handleCreate} style={s.btnPrimary}>Simpan Akun</button>
          </div>
        )}

        {/* -------- DAFTAR AKUN -------- */}
        {tab === 'daftar' && (
          <div>
            {list.map(a => (
              <div key={a.id} style={{ ...s.card, padding: 16, marginBottom: 12 }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 16 }}>{a.username}</strong>
                  <Badge color={roleColor[a.role]  || 'pink'}>{a.role}</Badge>
                  <Badge color={statusColor[a.status] || 'orange'}>{a.status}</Badge>
                  {/* Show keys toggle */}
                  {a.role !== 'owner' && (
                    <button onClick={() => setShowKey(prev => ({ ...prev, [a.id]: !prev[a.id] }))}
                      style={{ marginLeft: 'auto', background: C.soft, border: 'none', borderRadius: 20, padding: '3px 10px', color: C.pink, fontWeight: 700, cursor: 'pointer', fontSize: 11 }}>
                      {showKey[a.id] ? '🔒 Sembunyikan' : '🔑 Lihat Key'}
                    </button>
                  )}
                </div>

                {showKey[a.id] && a.role !== 'owner' && (
                  <div style={{ background: C.soft, borderRadius: 10, padding: '8px 12px', marginBottom: 10, fontSize: 12, color: '#555' }}>
                    <p>Key 1: <strong>{a.key1}</strong></p>
                    <p>Key 2: <strong>{a.key2}</strong></p>
                  </div>
                )}

                {a.role === 'owner'
                  ? <p style={{ fontSize: 12, color: '#bbb', margin: 0 }}>Owner tidak bisa diubah</p>
                  : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <Btn active={a.status === 'active'}   color={C.green}  onClick={() => setStatus(a.id, 'active')}>✅ Active</Btn>
                      <Btn active={a.status === 'pending'}  color="#f97316"  onClick={() => setStatus(a.id, 'pending')}>⏳ Pending</Btn>
                      <Btn active={a.status === 'kicked'}   color={C.red}    onClick={() => setStatus(a.id, 'kicked')}>🚫 Kick</Btn>
                      <button onClick={() => handleDelete(a.id)}
                        style={{ ...s.btnSm, background: '#fee2e2', color: C.red, borderRadius: 50 }}>🗑️ Hapus</button>
                    </div>
                  )
                }
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Btn({ active, color, onClick, children }) {
  return (
    <button onClick={onClick}
      style={{ ...s.btnSm, borderRadius: 50, background: active ? color : `${color}22`, color: active ? '#fff' : color }}>
      {children}
    </button>
  )
}

const lbl = { display: 'block', fontSize: 13, fontWeight: 700, color: C.sub, marginBottom: 4 }
const C = {
  pink: '#ff4d8d', bg: '#fff5fb', card: '#ffffff',
  soft: '#ffeef6', border: '#ffd6ec', sub: '#888',
  green: '#22c55e', red: '#ef4444',
}
