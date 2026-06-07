import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Message from '../components/Message.jsx'
import { hasSupabaseEnv, supabase } from '../lib/supabase.js'
import { authErrorMessage } from '../utils/authErrors.js'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    setError('')
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
    if (loginError) setError(authErrorMessage(loginError, 'Login'))
    else navigate('/dashboard')
  }

  if (!hasSupabaseEnv) return <Message tone="error">Missing Supabase environment variables.</Message>

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <form className="rounded border bg-white p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Log in</h1>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <input className="mt-5 w-full rounded border p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="mt-3 w-full rounded border p-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="focus-ring mt-5 w-full rounded bg-emerald-700 px-4 py-3 font-semibold text-white">
          Log in
        </button>
        <p className="mt-4 text-sm">Need an account? <Link className="text-emerald-700" to="/signup">Sign up</Link></p>
      </form>
    </main>
  )
}
