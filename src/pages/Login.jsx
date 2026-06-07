import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Message from '../components/Message.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { hasSupabaseEnv, supabase } from '../lib/supabase.js'
import { authErrorMessage } from '../utils/authErrors.js'
import { normalizeEmail, normalizePassword } from '../utils/authInput.js'
import { resendConfirmationEmail } from '../utils/resendConfirmation.js'
import { sendPasswordReset } from '../utils/resetPassword.js'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)
    const credentials = {
      email: normalizeEmail(email),
      password: normalizePassword(password),
    }
    const { error: loginError } = await supabase.auth.signInWithPassword(credentials)
    setLoading(false)
    if (loginError) setError(authErrorMessage(loginError, 'Login'))
    else navigate('/dashboard')
  }

  async function resendConfirmation() {
    setError('')
    setNotice('')
    const message = await resendConfirmationEmail(email)
    if (message.startsWith('Confirmation')) setNotice(message)
    else setError(message)
  }

  async function resetPassword() {
    setError('')
    setNotice('')
    const message = await sendPasswordReset(email)
    if (message.startsWith('Password')) setNotice(message)
    else setError(message)
  }

  if (!hasSupabaseEnv) return <Message tone="error">Missing Supabase environment variables.</Message>

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <form className="rounded border bg-white p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Log in</h1>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        {notice && <p className="mt-3 text-sm text-emerald-700">{notice}</p>}
        <input className="mt-5 w-full rounded border p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput value={password} onChange={setPassword} />
        <button disabled={loading} className="focus-ring mt-5 w-full rounded bg-emerald-700 px-4 py-3 font-semibold text-white disabled:bg-slate-400">
          {loading ? 'Logging in...' : 'Log in'}
        </button>
        <button type="button" className="mt-3 text-sm text-emerald-700" onClick={resendConfirmation}>
          Resend confirmation email
        </button>
        <button type="button" className="ml-4 mt-3 text-sm text-emerald-700" onClick={resetPassword}>
          Reset password
        </button>
        <p className="mt-4 text-sm">Need an account? <Link className="text-emerald-700" to="/signup">Sign up</Link></p>
      </form>
    </main>
  )
}
