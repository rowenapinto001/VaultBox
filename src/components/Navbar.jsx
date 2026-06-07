import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'

export default function Navbar() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function signOut() {
    await supabase?.auth.signOut()
    navigate('/login')
  }

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-emerald-700">
          ResumeLens AI
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
          {!user && <NavLink to="/login">Login</NavLink>}
          {!user && <NavLink to="/signup">Signup</NavLink>}
          {user && (
            <button className="focus-ring rounded bg-slate-900 px-3 py-2 text-white" onClick={signOut}>
              Sign out
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}
