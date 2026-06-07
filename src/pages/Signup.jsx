import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Message from '../components/Message.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { hasSupabaseEnv, supabase } from '../lib/supabase.js'
import { authErrorMessage } from '../utils/authErrors.js'
import { normalizeEmail, normalizePassword } from '../utils/authInput.js'
import { resendConfirmationEmail } from '../utils/resendConfirmation.js'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    setNotice('')
    setLoading(true)
    const credentials = {
      email: normalizeEmail(email),
      password: normalizePassword(password),
    }
    const { data, error } = await supabase.auth.signUp(credentials)
    setLoading(false)
    if (error) setNotice(authErrorMessage(error, 'Signup'))
    else if (data.session) navigate('/dashboard')
    else setNotice('Account created. Confirm your email before logging in.')
  }

  async function resendConfirmation() {
    setNotice(await resendConfirmationEmail(email))
  }

  if (!hasSupabaseEnv) return <Message tone="error">Missing Supabase environment variables.</Message>

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <form className="rounded border bg-white p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Create account</h1>
        {notice && <p className="mt-3 text-sm text-slate-700">{notice}</p>}
        <input className="mt-5 w-full rounded border p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput value={password} onChange={setPassword} minLength="8" />
        <button disabled={loading} className="focus-ring mt-5 w-full rounded bg-emerald-700 px-4 py-3 font-semibold text-white disabled:bg-slate-400">
          {loading ? 'Creating account...' : 'Sign up'}
        </button>
        <button type="button" className="mt-3 text-sm text-emerald-700" onClick={resendConfirmation}>
          Resend confirmation email
        </button>
        <p className="mt-4 text-sm">Already have an account? <Link className="text-emerald-700" to="/login">Log in</Link></p>
      </form>
    </main>
  )
}
