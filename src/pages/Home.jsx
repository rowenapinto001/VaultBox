import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Home() {
  const { user } = useAuth()

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.1fr_.9fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Resume Analyzer</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
          ResumeLens AI helps tune your resume for real job descriptions.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          Upload a PDF resume, add a job description, and get ATS scoring, match scoring,
          missing skills, keyword gaps, and improvement ideas.
        </p>
        <Link
          to={user ? '/dashboard' : '/signup'}
          className="focus-ring mt-6 inline-block rounded bg-emerald-700 px-5 py-3 font-semibold text-white"
        >
          Start analyzing
        </Link>
      </section>
      <section className="rounded border bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">Production-minded v1</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-700">
          <li>Private Supabase Storage paths by user ID.</li>
          <li>Row Level Security for resumes and analyses.</li>
          <li>Rule-based analyzer first, server-side AI ready later.</li>
          <li>PDF validation, readable-text checks, and clear error states.</li>
        </ul>
      </section>
    </main>
  )
}
