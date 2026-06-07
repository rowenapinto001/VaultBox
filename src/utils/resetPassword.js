import { supabase } from '../lib/supabase.js'
import { authErrorMessage } from './authErrors.js'
import { normalizeEmail } from './authInput.js'

export async function sendPasswordReset(email) {
  const cleanEmail = normalizeEmail(email)
  if (!cleanEmail) return 'Enter your email first, then send a reset link.'

  const redirectTo = `${window.location.origin}/reset-password`
  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, { redirectTo })
  if (error) return authErrorMessage(error, 'Password reset')
  return 'Password reset email sent. Check your inbox and spam folder.'
}
