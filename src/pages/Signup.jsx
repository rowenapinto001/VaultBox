import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Message from '../components/Message.jsx'
import { hasSupabaseEnv, supabase } from '../lib/supabase.js'
import { authErrorMessage } from '../utils/authErrors.js'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    setNotice('')
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) setNotice(authErrorMessage(error, 'Signup'))
    else if (data.session) navigate('/dashboard')
    else setNotice('Check your email to confirm your account, then log in.')
  }

  if (!hasSupabaseEnv) return <Message tone="error">Missing Supabase environment variables.</Message>

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <form className="rounded border bg-white p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Create account</h1>
        {notice && <p className="mt-3 text-sm text-slate-700">{notice}</p>}
        <input className="mt-5 w-full rounded border p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="mt-3 w-full rounded border p-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="8" />
        <button className="focus-ring mt-5 w-full rounded bg-emerald-700 px-4 py-3 font-semibold text-white">
          Sign up
        </button>
        <p className="mt-4 text-sm">Already have an account? <Link className="text-emerald-700" to="/login">Log in</Link></p>
      </form>
    </main>
  )
}
