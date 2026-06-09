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
    <main className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4 py-6">
      <form className="flex min-h-[82vh] w-full max-w-[88vw] flex-col justify-center rounded border bg-white p-6 text-center shadow-sm sm:p-12 lg:p-16" onSubmit={submit}>
        <h1 className="text-3xl font-bold sm:text-5xl">Create account</h1>
        {notice && <p className="mt-3 text-sm text-slate-700">{notice}</p>}
        <input className="mx-auto mt-8 w-full max-w-3xl rounded border p-4 text-center text-base sm:text-lg" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput value={password} onChange={setPassword} minLength="8" />
        <button disabled={loading} className="focus-ring mx-auto mt-6 w-full max-w-3xl rounded bg-emerald-700 px-4 py-4 text-base font-semibold text-white disabled:bg-slate-400 sm:text-lg">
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
