export function authErrorMessage(error, action = 'Auth') {
  const message = error?.message || `${action} failed.`
  const lower = message.toLowerCase()

  if (lower.includes('invalid login')) {
    return 'Account not found, email not confirmed, or password is incorrect.'
  }
  if (lower.includes('email not confirmed')) return 'Please confirm your email before logging in.'
  if (lower.includes('email address') && lower.includes('invalid')) return 'Use a real, valid email address.'
  if (lower.includes('password')) return 'Use a stronger password with at least 8 characters.'
  if (lower.includes('already registered')) return 'That email is already registered. Try logging in.'
  if (lower.includes('signup') && lower.includes('disabled')) return 'Signup is disabled in Supabase Auth settings.'
  if (lower.includes('rate limit')) return 'Too many attempts. Wait a minute and try again.'

  return `${action} failed: ${message}`
}
