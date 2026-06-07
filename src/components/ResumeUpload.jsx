import { validateResumeFile } from '../utils/fileHelpers.js'

export default function ResumeUpload({ files, onChange, disabled }) {
  const errors = files.map((file) => validateResumeFile(file)).filter(Boolean)

  return (
    <section className="rounded border bg-white p-4">
      <label className="block text-sm font-semibold text-slate-800" htmlFor="resume">
        Resume PDFs
      </label>
      <input
        id="resume"
        type="file"
        accept="application/pdf"
        multiple
        disabled={disabled}
        className="mt-3 w-full rounded border p-2 text-sm"
        onChange={(event) => onChange(Array.from(event.target.files ?? []))}
      />
      <p className="mt-2 text-xs text-slate-500">
        Select one or more PDFs. Each file must be 5 MB max.
      </p>
      {!!files.length && (
        <ul className="mt-3 space-y-1 text-xs text-slate-600">
          {files.map((file) => <li key={`${file.name}-${file.size}`}>{file.name}</li>)}
        </ul>
      )}
      {errors.map((error) => <p className="mt-2 text-sm text-red-700" key={error}>{error}</p>)}
    </section>
  )
}
