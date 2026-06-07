import { useState } from 'react'

export default function PasswordInput({ value, onChange, minLength }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative mt-3">
      <input
        className="w-full rounded border p-3 pr-20"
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
