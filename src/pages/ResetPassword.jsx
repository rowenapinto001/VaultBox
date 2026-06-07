import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PasswordInput from '../components/PasswordInput.jsx'
import { supabase } from '../lib/supabase.js'
import { authErrorMessage } from '../utils/authErrors.js'
import { normalizePassword } from '../utils/authInput.js'

export default function ResetPassword() {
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
    const { error: updateError } = await supabase.auth.updateUser({
      password: normalizePassword(password),
    })
    setLoading(false)
    if (updateError) setError(authErrorMessage(updateError, 'Password update'))
    else {
      setNotice('Password updated. Redirecting to dashboard...')
      setTimeout(() => navigate('/dashboard'), 800)
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <form className="rounded border bg-white p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Reset password</h1>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        {notice && <p className="mt-3 text-sm text-emerald-700">{notice}</p>}
        <p className="mt-3 text-sm text-slate-600">Enter a new password after opening your reset email.</p>
        <PasswordInput value={password} onChange={setPassword} minLength="8" />
        <button disabled={loading} className="focus-ring mt-5 w-full rounded bg-emerald-700 px-4 py-3 font-semibold text-white disabled:bg-slate-400">
          {loading ? 'Updating...' : 'Update password'}
        </button>
        <Link className="mt-4 block text-sm text-emerald-700" to="/login">Back to login</Link>
      </form>
    </main>
  )
}
