export default function ScoreCard({ label, value }) {
  const color = value >= 75 ? 'text-emerald-700' : value >= 45 ? 'text-amber-700' : 'text-red-700'

  return (
    <div className="rounded border bg-white p-4">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={`mt-2 text-4xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-slate-500">out of 100</p>
    </div>
  )
}
