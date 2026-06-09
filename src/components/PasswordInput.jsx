import { useState } from 'react'

export default function PasswordInput({ value, onChange, minLength }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative mx-auto mt-3 w-full max-w-3xl">
      <input
        className="w-full rounded border p-4 pr-20 text-center text-base sm:text-lg"
        type={visible ? 'text' : 'password'}
        placeholder="Password"
        value={value}
        minLength={minLength}
        onChange={(event) => onChange(event.target.value)}
        required
      />
      <button
        type="button"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
        aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}
