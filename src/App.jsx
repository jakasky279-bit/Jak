// ============================================================
//  App.jsx  –  router berdasarkan role
// ============================================================
import { useState } from 'react'
import LoginPage    from './pages/LoginPage.jsx'
import UserPage     from './pages/UserPage.jsx'
import AdminPage    from './pages/AdminPage.jsx'
import ModeratorPage from './pages/ModeratorPage.jsx'
import OwnerPage    from './pages/OwnerPage.jsx'

export default function App() {
  const [user, setUser] = useState(null)

  const logout = () => setUser(null)

  if (!user)                              return <LoginPage    onLogin={setUser} />
  if (user.role === 'owner')              return <OwnerPage    user={user} onLogout={logout} />
  if (user.role === 'admin')              return <AdminPage    user={user} onLogout={logout} />
  if (user.role === 'moderator')          return <ModeratorPage user={user} onLogout={logout} />
  /* user / vip */                        return <UserPage     user={user} onLogout={logout} />
}
