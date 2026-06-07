export default function AnalysisHistory({ items, onOpen, onDelete }) {
  return (
    <section className="rounded border bg-white p-4">
      <h2 className="text-lg font-semibold text-slate-900">Previous analyses</h2>
      {!items.length && <p className="mt-3 text-sm text-slate-500">No analyses yet.</p>}
      <div className="mt-3 space-y-3">
        {items.map((item) => (
          <article key={item.id} className="rounded border p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-medium text-slate-900">{item.job_title}</h3>
                <p className="text-xs text-slate-500">{new Date(item.created_at).toLocaleString()}</p>
                <p className="mt-1 text-sm text-slate-700">
                  ATS {item.ats_score} / Match {item.match_score}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="rounded border px-3 py-1 text-sm" onClick={() => onOpen(item)}>
                  Open
                </button>
                <button className="rounded bg-red-700 px-3 py-1 text-sm text-white" onClick={() => onDelete(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
