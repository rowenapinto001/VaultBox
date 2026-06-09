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
    <main className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4 py-6">
      <form className="flex min-h-[78vh] w-full max-w-[82vw] flex-col justify-center rounded border bg-white p-6 text-center shadow-sm sm:p-12 lg:p-16" onSubmit={submit}>
        <h1 className="text-3xl font-bold sm:text-5xl">Log in</h1>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        {notice && <p className="mt-3 text-sm text-emerald-700">{notice}</p>}
        <input className="mx-auto mt-8 w-full max-w-3xl rounded border p-4 text-center text-base sm:text-lg" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput value={password} onChange={setPassword} />
        <button disabled={loading} className="focus-ring mx-auto mt-6 w-full max-w-3xl rounded bg-emerald-700 px-4 py-4 text-base font-semibold text-white disabled:bg-slate-400 sm:text-lg">
          {loading ? 'Logging in...' : 'Log in'}
        </button>
        <div className="mt-4 flex flex-col items-center gap-2 text-sm sm:flex-row sm:justify-center">
          <button type="button" className="text-emerald-700" onClick={resendConfirmation}>
            Resend confirmation email
          </button>
          <button type="button" className="text-emerald-700" onClick={resetPassword}>
            Reset password
          </button>
        </div>
        <p className="mt-4 text-sm">Need an account? <Link className="text-emerald-700" to="/signup">Sign up</Link></p>
      </form>
    </main>
  )
}
