// ============================================================
//  store.js  –  shared state & mock data (no backend needed)
// ============================================================

export const VIP_KEYS = ['VIPKEY-2024', 'PREMIUM-XYZ', 'VIP-001']

export let accounts = [
  { id: 1, username: 'owner',  role: 'owner',     status: 'active', key1: 'ownerkey1', key2: 'ownerkey2' },
  { id: 2, username: 'admin1', role: 'admin',     status: 'active', key1: 'adminkey1', key2: 'adminkey2' },
  { id: 3, username: 'mod1',   role: 'moderator', status: 'active', key1: 'modkey1',   key2: 'modkey2'   },
  { id: 4, username: 'JakSky', role: 'admin',     status: 'kicked', key1: 'k1',        key2: 'k2'        },
]

export let contents = [
  {
    id: 1, title: 'Test', thumbnail: null, videoName: null,
    description: 'Konten pertama', vipKey: '', isVip: false, expired: false,
    rating: 0, views: 1, likes: 0, dislikes: 0, downloads: 0,
    comments: [], uploadedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 2, title: 'Q', thumbnail: null, videoName: null,
    description: 'Expired content', vipKey: '', isVip: true, expired: true,
    rating: 0, views: 1, likes: 0, dislikes: 0, downloads: 0,
    comments: [], uploadedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 3, title: 'Test VIP', thumbnail: null, videoName: 'video1.mp4',
    description: 'Konten VIP keren', vipKey: 'VIPKEY-2024', isVip: true, expired: false,
    rating: 5, views: 2, likes: 1, dislikes: 0, downloads: 1,
    comments: [{ id: 1, user: 'user1', text: 'keren!', replies: [] }],
    uploadedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 4, title: 'Test 2', thumbnail: null, videoName: 'video2.mp4',
    description: 'Test dua', vipKey: '', isVip: true, expired: false,
    rating: 5, views: 2, likes: 0, dislikes: 0, downloads: 8,
    comments: [{ id: 1, user: 'user2', text: 'mantap', replies: [] }],
    uploadedAt: new Date().toISOString(),
  },
  {
    id: 5, title: 'Hi', thumbnail: null, videoName: null,
    description: 'Halo dunia', vipKey: '', isVip: false, expired: false,
    rating: 0, views: 3, likes: 1, dislikes: 0, downloads: 1,
    comments: [], uploadedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
]

// Mutation helpers (simulate DB)
export const addAccount   = (acc) => accounts.push({ ...acc, id: Date.now(), status: 'pending' })
export const updateAccount = (id, patch) => { const i = accounts.findIndex(a => a.id === id); if (i >= 0) accounts[i] = { ...accounts[i], ...patch } }
export const deleteAccount = (id) => { accounts = accounts.filter(a => a.id !== id) }

export const addContent    = (c)  => contents.push({ ...c, id: Date.now(), rating: 0, views: 0, likes: 0, dislikes: 0, downloads: 0, comments: [], uploadedAt: new Date().toISOString() })
export const updateContent = (id, patch) => { const i = contents.findIndex(c => c.id === id); if (i >= 0) contents[i] = { ...contents[i], ...patch } }
export const deleteContent = (id) => { contents = contents.filter(c => c.id !== id) }
export const addComment    = (contentId, comment) => { const c = contents.find(x => x.id === contentId); if (c) c.comments.push(comment) }
