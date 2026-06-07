const tones = {
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
}

export default function Message({ children, tone = 'info' }) {
  return (
    <div className={`mx-auto my-4 max-w-3xl rounded border px-4 py-3 text-sm ${tones[tone]}`}>
      {children}
    </div>
  )
}
