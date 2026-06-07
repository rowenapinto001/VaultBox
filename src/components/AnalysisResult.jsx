import ScoreCard from './ScoreCard.jsx'

function List({ title, items }) {
  return (
    <section className="rounded border bg-white p-4">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      {items?.length ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-500">Nothing to show yet.</p>
      )}
    </section>
  )
}

export default function AnalysisResult({ analysis }) {
  if (!analysis) return null
  const result = analysis.result_json

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <ScoreCard label="ATS score" value={result.atsScore} />
        <ScoreCard label="Match score" value={result.matchScore} />
        <div className="rounded border bg-white p-4">
          <p className="text-sm font-medium text-slate-500">Recommendation</p>
          <p className="mt-3 text-2xl font-bold text-slate-900">{result.recommendation}</p>
        </div>
      </div>
      <section className="rounded border bg-white p-4">
        <h3 className="font-semibold text-slate-900">Role-fit summary</h3>
        <p className="mt-2 text-sm text-slate-700">{result.roleFitSummary}</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <List title="Matching skills" items={result.matchingSkills} />
        <List title="Missing skills" items={result.missingSkills} />
        <List title="Keywords found" items={result.keywordsFound} />
        <List title="Keywords missing" items={result.keywordsMissing} />
        <List title="Strengths" items={result.strengths} />
        <List title="Weaknesses" items={result.weaknesses} />
      </div>
      <List title="Improvement suggestions" items={result.suggestions} />
      <section className="rounded border bg-white p-4">
        <h3 className="font-semibold text-slate-900">Suggested summary rewrite</h3>
        <p className="mt-2 text-sm text-slate-700">{result.summaryRewrite}</p>
      </section>
      <List title="Project / experience improvements" items={result.projectImprovements} />
    </div>
  )
}
