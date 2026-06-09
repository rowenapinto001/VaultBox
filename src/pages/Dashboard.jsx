import { useState } from 'react'
import AnalysisHistory from '../components/AnalysisHistory.jsx'
import AnalysisResult from '../components/AnalysisResult.jsx'
import JobDescriptionInput from '../components/JobDescriptionInput.jsx'
import Message from '../components/Message.jsx'
import ResumeUpload from '../components/ResumeUpload.jsx'
import useResumeAnalysis from '../hooks/useResumeAnalysis.js'
import { validateMeaningfulText, validateResumeFile } from '../utils/fileHelpers.js'

export default function Dashboard() {
  const [resumeFiles, setResumeFiles] = useState([])
  const [jobDescription, setJobDescription] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [formError, setFormError] = useState('')
  const { analyze, current, setCurrent, history, loading, error, removeAnalysis } = useResumeAnalysis()

  async function submit(event) {
    event.preventDefault()
    setFormError('')
    const resumeError = resumeFiles.length
      ? resumeFiles.map(validateResumeFile).find(Boolean)
      : 'Please choose at least one resume PDF.'
    const jobError = validateMeaningfulText(jobDescription, 'Job description')
    if (resumeError || jobError) {
      setFormError(resumeError || jobError)
      return
    }
    await analyze({ resumeFiles, jobDescription, jobTitle })
  }

  return (
    <main className="mx-auto max-w-[88vw] space-y-8 px-4 py-8 lg:py-10">
      <header>
        <h1 className="text-3xl font-bold text-slate-950 lg:text-4xl">Dashboard</h1>
        <p className="mt-2 text-base text-slate-600 lg:text-lg">Upload resumes and compare them with a target role.</p>
      </header>

      {(formError || error) && <Message tone="error">{formError || error}</Message>}

      <form className="grid gap-6 lg:grid-cols-2" onSubmit={submit}>
        <div className="space-y-6">
          <input
            className="w-full rounded border bg-white p-4 text-base"
            placeholder="Job title, e.g. Frontend Developer"
            value={jobTitle}
            disabled={loading}
            onChange={(event) => setJobTitle(event.target.value)}
          />
          <ResumeUpload files={resumeFiles} onChange={setResumeFiles} disabled={loading} />
          <button
            disabled={loading}
            className="focus-ring w-full rounded bg-emerald-700 px-5 py-4 text-base font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? 'Analyzing...' : analyzeLabel(resumeFiles.length)}
          </button>
        </div>
        <JobDescriptionInput
          value={jobDescription}
          onChange={setJobDescription}
          disabled={loading}
          onError={setFormError}
        />
      </form>

      <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <AnalysisHistory items={history} onOpen={setCurrent} onDelete={removeAnalysis} />
        <section>
          {!current && (
            <div className="rounded border bg-white p-6 text-sm text-slate-500">
              Run an analysis or open one from history to see results.
            </div>
          )}
          <AnalysisResult analysis={current} />
        </section>
      </div>
    </main>
  )
}

function analyzeLabel(count) {
  if (!count) return 'Analyze resumes'
  return `Analyze ${count} resume${count === 1 ? '' : 's'}`
}
