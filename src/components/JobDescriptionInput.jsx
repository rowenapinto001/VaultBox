import { readJobFile, validateJobFile } from '../utils/fileHelpers.js'

export default function JobDescriptionInput({ value, onChange, disabled, onError }) {
  async function handleFile(file) {
    const validation = validateJobFile(file)
    if (validation) {
      onError(validation)
      return
    }
    try {
      onChange(await readJobFile(file))
    } catch (error) {
      onError(error.message)
    }
  }

  return (
    <section className="rounded border bg-white p-4">
      <label className="block text-sm font-semibold text-slate-800" htmlFor="job">
        Job description
      </label>
      <textarea
        id="job"
        rows="10"
        disabled={disabled}
        value={value}
        className="mt-3 w-full rounded border p-3 text-sm"
        placeholder="Paste the target job description here..."
        onChange={(event) => onChange(event.target.value)}
      />
      <label className="mt-3 block text-xs font-medium text-slate-600" htmlFor="job-file">
        Or upload PDF / TXT
      </label>
      <input
        id="job-file"
        type="file"
        accept="application/pdf,text/plain"
        disabled={disabled}
        className="mt-2 w-full rounded border p-2 text-sm"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
    </section>
  )
}
