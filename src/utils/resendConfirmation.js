import { supabase } from '../lib/supabase.js'
import { authErrorMessage } from './authErrors.js'
import { normalizeEmail } from './authInput.js'

export async function resendConfirmationEmail(email) {
  const cleanEmail = normalizeEmail(email)
  if (!cleanEmail) return 'Enter your email first, then resend confirmation.'

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: cleanEmail,
  })
  if (error) return authErrorMessage(error, 'Resend confirmation')
  return 'Confirmation email sent. Check your inbox and spam folder.'
}
