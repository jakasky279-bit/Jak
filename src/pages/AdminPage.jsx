// ============================================================
//  pages/AdminPage.jsx  –  upload konten, kelola daftar konten
// ============================================================
import { useState } from 'react'
import { contents, addContent, deleteContent, updateContent } from '../store.js'
import { C, s, Badge, Modal, TopBar, Toast, useToast } from '../components/UI.jsx'

const emptyForm = { title: '', description: '', vipKey: '', isVip: false, expired: false, thumbnail: null, videoName: null }

export default function AdminPage({ user, onLogout }) {
  const [tab, setTab]     = useState('upload')
  const [list, setList]   = useState([...contents])
  const [form, setForm]   = useState({ ...emptyForm })
  const [toast, showToast] = useToast()
  const [detail, setDetail] = useState(null)

  const refresh = () => setList([...contents])

  const handleThumbnail = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setForm(f => ({ ...f, thumbnail: ev.target.result }))
    reader.readAsDataURL(file)
  }

  const handleVideo = (e) => {
    const file = e.target.files[0]
    if (file) setForm(f => ({ ...f, videoName: file.name }))
  }

  const handleUpload = () => {
    if (!form.title.trim()) return showToast('⚠️ Judul wajib diisi!')
    addContent({ ...form })
    setForm({ ...emptyForm })
    refresh()
    showToast('✅ Konten berhasil diupload!')
    setTab('konten')
  }

  const handleDelete = (id) => {
    if (!window.confirm('Hapus konten ini?')) return
    deleteContent(id)
    refresh()
    showToast('🗑️ Konten dihapus.')
  }

  const toggleExpired = (c) => {
    updateContent(c.id, { expired: !c.expired })
    refresh()
  }

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(180deg,${C.border},${C.bg})` }}>
      <Toast msg={toast} />

      <TopBar title="⚙️ Admin Panel" badge="Admin" badgeColor="blue" user={user} onLogout={onLogout}
        extra={
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {['upload', 'konten'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ padding: '7px 20px', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13, background: tab === t ? C.pink : C.soft, color: tab === t ? '#fff' : C.pink }}>
                {t === 'upload' ? '📤 Upload' : '📋 Konten'}
              </button>
            ))}
          </div>
        }
      />

      <div style={{ padding: 16 }}>

        {/* -------- UPLOAD TAB -------- */}
        {tab === 'upload' && (
          <div style={s.card}>
            <h3 style={{ margin: '0 0 16px', color: C.pink, fontSize: 18, fontWeight: 900 }}>Upload Konten Baru</h3>

            <label style={labelSt}>Judul / Nama *</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Nama konten" style={s.input} />

            <label style={labelSt}>Deskripsi</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Deskripsi konten..." rows={3} style={{ ...s.input, borderRadius: 16, resize: 'vertical' }} />

            <label style={labelSt}>Key VIP (opsional)</label>
            <input value={form.vipKey} onChange={e => setForm(f => ({ ...f, vipKey: e.target.value }))} placeholder="Contoh: VIPKEY-2024" style={s.input} />

            <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 700, fontSize: 14, color: C.pink }}>
                <input type="checkbox" checked={form.isVip} onChange={e => setForm(f => ({ ...f, isVip: e.target.checked }))} style={{ width: 16, height: 16 }} />
                Konten VIP 🔒
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 700, fontSize: 14, color: C.sub }}>
                <input type="checkbox" checked={form.expired} onChange={e => setForm(f => ({ ...f, expired: e.target.checked }))} style={{ width: 16, height: 16 }} />
                Tandai Expired
              </label>
            </div>

            {/* Thumbnail upload */}
            <label style={labelSt}>📸 Thumbnail</label>
            <div style={{ border: `2px dashed ${C.border}`, borderRadius: 14, padding: 14, marginBottom: 12, textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
              <input type="file" accept="image/*" onChange={handleThumbnail} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} />
              {form.thumbnail
                ? <img src={form.thumbnail} style={{ width: '100%', maxHeight: 160, objectFit: 'cover', borderRadius: 10 }} />
                : <div style={{ padding: '12px 0' }}>
                    <div style={{ fontSize: 32, marginBottom: 4 }}>🖼️</div>
                    <p style={{ fontSize: 13, color: C.sub }}>Tap untuk pilih gambar thumbnail</p>
                  </div>
              }
            </div>

            {/* Video / file upload */}
            <label style={labelSt}>🎬 Video / File Support</label>
            <div style={{ border: `2px dashed ${C.border}`, borderRadius: 14, padding: 14, marginBottom: 16, textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
              <input type="file" accept="video/*,.pdf,.zip,.rar,.mp4,.mkv" onChange={handleVideo} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} />
              {form.videoName
                ? <p style={{ color: C.green, fontWeight: 700, fontSize: 14 }}>✅ {form.videoName}</p>
                : <div style={{ padding: '12px 0' }}>
                    <div style={{ fontSize: 32, marginBottom: 4 }}>🎬</div>
                    <p style={{ fontSize: 13, color: C.sub }}>Tap untuk pilih video / file<br /><span style={{ fontSize: 11 }}>mp4, mkv, pdf, zip, rar</span></p>
                  </div>
              }
            </div>

            <button onClick={handleUpload} style={s.btnPrimary}>📤 Upload Sekarang</button>
          </div>
        )}

        {/* -------- KONTEN TAB -------- */}
        {tab === 'konten' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ color: C.pink, fontWeight: 900, fontSize: 17 }}>Daftar Konten ({list.length})</h3>
            </div>
            {list.length === 0 && (
              <div style={{ textAlign: 'center', padding: '48px 0', color: '#ccc' }}>
                <div style={{ fontSize: 40 }}>📭</div>
                <p style={{ marginTop: 8 }}>Belum ada konten</p>
              </div>
            )}
            {list.map(c => (
              <div key={c.id} style={{ ...s.card, padding: 14, marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center' }}>
                {/* Thumb */}
                <div style={{ width: 64, height: 48, background: `linear-gradient(135deg,${C.border},#ffb3d9)`, borderRadius: 10, flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {c.thumbnail ? <img src={c.thumbnail} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 20, opacity: 0.3 }}>🎬</span>}
                </div>
                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 800, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>{c.title}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {c.isVip    && <Badge color="purple">VIP</Badge>}
                    {c.expired  && <Badge color="red">Expired</Badge>}
                    {!c.expired && !c.isVip && <Badge color="green">Aktif</Badge>}
                    <span style={{ fontSize: 11, color: C.sub }}>👁 {c.views} · ⬇️ {c.downloads} · 💬 {c.comments.length}</span>
                  </div>
                </div>
                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                  <button onClick={() => toggleExpired(c)} style={{ ...s.btnSm, padding: '5px 10px', background: c.expired ? '#fef3c7' : '#fee2e2', color: c.expired ? '#f97316' : C.red, fontSize: 11 }}>
                    {c.expired ? '♻️ Aktifkan' : '⏰ Expired'}
                  </button>
                  <button onClick={() => handleDelete(c.id)} style={{ ...s.btnSm, padding: '5px 10px', background: '#fee2e2', color: C.red, fontSize: 11 }}>🗑️ Hapus</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const labelSt = { display: 'block', fontSize: 13, fontWeight: 700, color: C.sub, marginBottom: 4 }
