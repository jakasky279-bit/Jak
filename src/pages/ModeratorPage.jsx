// ============================================================
//  pages/ModeratorPage.jsx  –  balas & hapus komentar
// ============================================================
import { useState } from 'react'
import { contents } from '../store.js'
import { C, s, TopBar, Toast, useToast } from '../components/UI.jsx'

export default function ModeratorPage({ user, onLogout }) {
  // Collect all comments from all content
  const buildList = () =>
    contents.flatMap(c =>
      c.comments.map(cm => ({ ...cm, contentId: c.id, contentTitle: c.title, replied: cm.replied || false, reply: '' }))
    )

  const [list, setList]    = useState(buildList)
  const [toast, showToast] = useToast()

  const setReply = (id, val) => setList(prev => prev.map(c => c.id === id ? { ...c, reply: val } : c))

  const sendReply = (id) => {
    const item = list.find(c => c.id === id)
    if (!item?.reply?.trim()) return showToast('⚠️ Tulis balasan dulu!')
    setList(prev => prev.map(c => c.id === id ? { ...c, replied: true } : c))
    showToast('✅ Balasan terkirim!')
  }

  const deleteComment = (id) => {
    setList(prev => prev.filter(c => c.id !== id))
    showToast('🗑️ Komentar dihapus.')
  }

  const pending  = list.filter(c => !c.replied)
  const replied  = list.filter(c =>  c.replied)

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(180deg,${C.border},${C.bg})` }}>
      <Toast msg={toast} />
      <TopBar title="💬 Moderator Panel" badge="Moderator" badgeColor="green" user={user} onLogout={onLogout} />

      <div style={{ padding: 16 }}>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          <div style={{ background: C.card, borderRadius: 16, padding: 14, textAlign: 'center', boxShadow: '0 2px 10px rgba(255,77,141,0.08)' }}>
            <p style={{ fontSize: 28, fontWeight: 900, color: C.pink }}>{pending.length}</p>
            <p style={{ fontSize: 12, color: C.sub, fontWeight: 700 }}>Belum Dibalas</p>
          </div>
          <div style={{ background: C.card, borderRadius: 16, padding: 14, textAlign: 'center', boxShadow: '0 2px 10px rgba(255,77,141,0.08)' }}>
            <p style={{ fontSize: 28, fontWeight: 900, color: C.green }}>{replied.length}</p>
            <p style={{ fontSize: 12, color: C.sub, fontWeight: 700 }}>Sudah Dibalas</p>
          </div>
        </div>

        {/* Pending */}
        {pending.length > 0 && (
          <>
            <h3 style={{ color: C.pink, fontWeight: 900, fontSize: 15, marginBottom: 10 }}>🔔 Perlu Dibalas ({pending.length})</h3>
            {pending.map(cm => (
              <CommentCard key={cm.id} cm={cm} onReplyChange={setReply} onSend={sendReply} onDelete={deleteComment} />
            ))}
          </>
        )}

        {/* Replied */}
        {replied.length > 0 && (
          <>
            <h3 style={{ color: C.green, fontWeight: 900, fontSize: 15, margin: '16px 0 10px' }}>✅ Sudah Dibalas ({replied.length})</h3>
            {replied.map(cm => (
              <CommentCard key={cm.id} cm={cm} onReplyChange={setReply} onSend={sendReply} onDelete={deleteComment} />
            ))}
          </>
        )}

        {list.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#ccc' }}>
            <div style={{ fontSize: 40 }}>💬</div>
            <p style={{ marginTop: 8 }}>Belum ada komentar</p>
          </div>
        )}
      </div>
    </div>
  )
}

function CommentCard({ cm, onReplyChange, onSend, onDelete }) {
  return (
    <div style={{ background: '#fff', borderRadius: 18, padding: 14, marginBottom: 12, boxShadow: '0 2px 10px rgba(255,77,141,0.08)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div>
          <strong style={{ fontSize: 14, color: C.pink }}>{cm.user}</strong>
          <span style={{ fontSize: 11, color: '#bbb', marginLeft: 8 }}>di: {cm.contentTitle}</span>
        </div>
        <button onClick={() => onDelete(cm.id)}
          style={{ background: '#fee2e2', border: 'none', borderRadius: 10, padding: '4px 10px', color: C.red, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>
          🗑️
        </button>
      </div>

      <div style={{ background: C.soft, borderRadius: 12, padding: '8px 12px', marginBottom: 10 }}>
        <p style={{ fontSize: 13, color: '#444' }}>{cm.text}</p>
      </div>

      {cm.replied ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 12, color: C.green, fontWeight: 700 }}>✅ Sudah dibalas</span>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={cm.reply || ''} onChange={e => onReplyChange(cm.id, e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onSend(cm.id)}
            placeholder="Tulis balasan..."
            style={{ ...s.input, margin: 0, flex: 1, fontSize: 13 }}
          />
          <button onClick={() => onSend(cm.id)}
            style={{ ...s.btnSm, background: C.pink, color: '#fff', padding: '0 16px', fontSize: 13 }}>
            Balas
          </button>
        </div>
      )}
    </div>
  )
}

const C = {
  pink: '#ff4d8d', pinkL: '#ff80b5', bg: '#fff5fb', card: '#ffffff',
  soft: '#ffeef6', border: '#ffd6ec', text: '#222', sub: '#888',
  green: '#22c55e', red: '#ef4444', blue: '#3b82f6',
}
