// ============================================================
//  pages/UserPage.jsx  –  halaman untuk user (gratis & VIP)
// ============================================================
import { useState, useEffect } from 'react'
import { contents, updateContent, addComment } from '../store.js'
import { C, s, Badge, Modal, StarRating, TopBar, Toast, useToast } from '../components/UI.jsx'

const TABS = ['Semua', 'Terbaru', 'Favorit', 'Trending', 'VIP', 'Expired']

export default function UserPage({ user, onLogout }) {
  const [list, setList]       = useState([...contents])
  const [tab, setTab]         = useState('Semua')
  const [search, setSearch]   = useState('')
  const [favs, setFavs]       = useState([])
  const [selected, setSelected] = useState(null)
  const [toast, showToast]    = useToast()

  // Refresh from store whenever modal closes
  useEffect(() => { if (!selected) setList([...contents]) }, [selected])

  const filtered = list.filter(c => {
    if (!c.title.toLowerCase().includes(search.toLowerCase())) return false
    switch (tab) {
      case 'Terbaru':  return !c.expired
      case 'Favorit':  return favs.includes(c.id)
      case 'Trending': return c.views >= 2
      case 'VIP':      return c.isVip
      case 'Expired':  return c.expired
      default:         return true
    }
  })

  const openContent = (c) => {
    if (c.expired)                            return showToast('Konten ini sudah expired.')
    if (c.isVip && user.role !== 'vip')       return showToast('Konten VIP! Butuh key VIP untuk akses. 🔒')
    updateContent(c.id, { views: c.views + 1 })
    setList([...contents])
    setSelected({ ...c, views: c.views + 1 })
  }

  const toggleFav = (e, id) => {
    e.stopPropagation()
    setFavs(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  /* ---- actions inside modal ---- */
  const doLike    = ()  => { updateContent(selected.id, { likes: selected.likes + 1 });       setSelected(s => ({ ...s, likes: s.likes + 1 })) }
  const doDislike = ()  => { updateContent(selected.id, { dislikes: selected.dislikes + 1 }); setSelected(s => ({ ...s, dislikes: s.dislikes + 1 })) }
  const doRate    = (r) => { updateContent(selected.id, { rating: r }); setSelected(s => ({ ...s, rating: r })) }
  const doDownload = () => {
    if (selected.isVip && user.role !== 'vip') return showToast('Konten VIP! Butuh key VIP. 🔒')
    updateContent(selected.id, { downloads: selected.downloads + 1 })
    setSelected(s => ({ ...s, downloads: s.downloads + 1 }))
    showToast('✅ Download dimulai!')
  }
  const doComment = (text) => {
    const cm = { id: Date.now(), user: user.username, text, replies: [] }
    addComment(selected.id, cm)
    setSelected(s => ({ ...s, comments: [...s.comments, cm] }))
  }

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(180deg,${C.border},${C.bg})` }}>
      <Toast msg={toast} />

      <TopBar
        title="🌸 JakSky"
        badge={user.role === 'vip' ? '👑 VIP' : null}
        badgeColor="purple"
        user={user}
        onLogout={onLogout}
        extra={
          <div style={{ marginTop: 10 }}>
            {/* Search */}
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Cari konten..." style={{ ...s.input, margin: '0 0 10px' }} />
            {/* Tabs */}
            <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
              {TABS.map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ padding: '6px 14px', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 12, whiteSpace: 'nowrap', transition: 'all .2s', background: tab === t ? C.pink : C.soft, color: tab === t ? '#fff' : C.pink }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* Grid */}
      <div style={{ padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {filtered.map(c => (
          <div key={c.id} onClick={() => openContent(c)}
            style={{ background: C.card, borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 16px rgba(255,77,141,0.10)', cursor: 'pointer', opacity: c.expired ? 0.65 : 1, position: 'relative', transition: 'transform .15s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>

            {/* Thumbnail */}
            <div style={{ height: 110, background: c.thumbnail ? `url(${c.thumbnail}) center/cover` : `linear-gradient(135deg,${C.border},#ffb3d9)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              {c.expired && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(60,60,60,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 13, letterSpacing: 2 }}>EXPIRED</div>
              )}
              {c.isVip && !c.expired && (
                <div style={{ position: 'absolute', top: 6, right: 6, background: C.pink, color: '#fff', borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 800 }}>VIP 🔒</div>
              )}
              {!c.thumbnail && !c.expired && <span style={{ fontSize: 28, opacity: 0.25 }}>🎬</span>}
              {/* Fav button */}
              <button onClick={e => toggleFav(e, c.id)}
                style={{ position: 'absolute', top: 6, left: 6, background: 'rgba(255,255,255,0.82)', border: 'none', borderRadius: 50, width: 28, height: 28, cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {favs.includes(c.id) ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Info */}
            <div style={{ padding: '8px 10px 10px' }}>
              <p style={{ fontWeight: 800, fontSize: 13, color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>{c.title}</p>
              {c.expired && <Badge color="red">Expired</Badge>}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                {[['⭐', c.rating], ['👁', c.views], ['👍', c.likes], ['💬', c.comments.length], ['⬇️', c.downloads]].map(([icon, val]) => (
                  <span key={icon} style={{ fontSize: 11, color: C.sub }}>{icon} {val}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '48px 0', color: '#ccc' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
            Tidak ada konten
          </div>
        )}
      </div>

      {/* Content Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''}>
        {selected && <ContentDetail content={selected} user={user} onLike={doLike} onDislike={doDislike} onRate={doRate} onDownload={doDownload} onComment={doComment} />}
      </Modal>
    </div>
  )
}

/* ---- ContentDetail (inside modal) ---- */
function ContentDetail({ content, user, onLike, onDislike, onRate, onDownload, onComment }) {
  const [text, setText] = useState('')

  return (
    <div>
      {/* Preview area */}
      <div style={{ background: `linear-gradient(135deg,${C.border},#ffb3d9)`, height: 180, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14, overflow: 'hidden' }}>
        {content.thumbnail
          ? <img src={content.thumbnail} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <span style={{ fontSize: 52, opacity: 0.25 }}>🎬</span>}
      </div>

      {content.videoName && (
        <p style={{ fontSize: 12, color: C.sub, marginBottom: 10 }}>📁 File: {content.videoName}</p>
      )}

      <p style={{ fontSize: 14, color: '#555', marginBottom: 14, lineHeight: 1.6 }}>{content.description}</p>

      {/* Rating */}
      <div style={{ marginBottom: 14 }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: C.sub, marginBottom: 6 }}>Rating kamu:</p>
        <StarRating value={content.rating} onChange={onRate} />
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        <button onClick={onLike}    style={{ ...s.btnSm, flex: 1, background: C.soft,  color: C.pink }}>👍 {content.likes}</button>
        <button onClick={onDislike} style={{ ...s.btnSm, flex: 1, background: C.soft,  color: C.pink }}>👎 {content.dislikes}</button>
        <button onClick={onDownload} style={{ ...s.btnSm, flex: 1, background: (content.isVip && user.role !== 'vip') ? '#eee' : C.pink, color: (content.isVip && user.role !== 'vip') ? '#bbb' : '#fff' }}>
          {content.isVip && user.role !== 'vip' ? '🔒 VIP' : `⬇️ ${content.downloads}`}
        </button>
      </div>

      {/* Comments */}
      <p style={{ fontWeight: 800, color: C.pink, marginBottom: 10 }}>💬 Komentar ({content.comments.length})</p>
      <div style={{ maxHeight: 180, overflowY: 'auto', marginBottom: 10 }}>
        {content.comments.map(cm => (
          <div key={cm.id} style={{ background: C.soft, borderRadius: 12, padding: '8px 12px', marginBottom: 8 }}>
            <strong style={{ fontSize: 13, color: C.pink }}>{cm.user}</strong>
            <p style={{ fontSize: 13, color: '#444', marginTop: 4 }}>{cm.text}</p>
          </div>
        ))}
        {content.comments.length === 0 && <p style={{ color: '#ccc', fontSize: 13 }}>Belum ada komentar.</p>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && text.trim()) { onComment(text); setText('') } }} placeholder="Tulis komentar..." style={{ ...s.input, margin: 0, flex: 1 }} />
        <button onClick={() => { if (text.trim()) { onComment(text); setText('') } }} style={{ ...s.btnSm, background: C.pink, color: '#fff', padding: '0 18px' }}>Kirim</button>
      </div>
    </div>
  )
}
