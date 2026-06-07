import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { insertAnalysisRecord, insertResumeRecord } from '../lib/analysisRecords.js'
import { supabase } from '../lib/supabase.js'
import { analyzeResume } from '../utils/analysisEngine.js'
import { extractPdfText, uniqueResumePath, validateMeaningfulText } from '../utils/fileHelpers.js'

export default function useResumeAnalysis() {
  const { user } = useAuth()
  const [history, setHistory] = useState([])
  const [current, setCurrent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadHistory = useCallback(async () => {
    if (!user) return
    const { data, error: dbError } = await supabase
      .from('analyses')
      .select('id, job_title, ats_score, match_score, result_json, created_at')
      .order('created_at', { ascending: false })
    if (dbError) setError('Could not load previous analyses.')
    else setHistory(data ?? [])
  }, [user])

  useEffect(() => {
    loadHistory()
  }, [loadHistory])

  async function analyze({ resumeFiles, jobDescription, jobTitle }) {
    if (!user || loading) return
    setLoading(true)
    setError('')

    try {
      let lastSaved = null
      for (const file of resumeFiles) {
        lastSaved = await analyzeOne(file, { user, jobDescription, jobTitle })
      }
      setCurrent(lastSaved)
      await loadHistory()
    } catch (analysisError) {
      setError(analysisError.message || 'Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function removeAnalysis(id) {
    const { error: deleteError } = await supabase.from('analyses').delete().eq('id', id)
    if (deleteError) setError('Could not delete that analysis.')
    else {
      setHistory((items) => items.filter((item) => item.id !== id))
      if (current?.id === id) setCurrent(null)
    }
  }

  return { analyze, current, setCurrent, history, loading, error, removeAnalysis }
}

async function analyzeOne(file, { user, jobDescription, jobTitle }) {
  const resumeText = await extractPdfText(file)
  const textError = validateMeaningfulText(resumeText, `Resume ${file.name}`)
  if (textError) throw new Error(textError)

  const filePath = uniqueResumePath(user.id, file.name)
  const upload = await supabase.storage.from('resume-files').upload(filePath, file)
  if (upload.error) throw new Error(`Upload failed for ${file.name}.`)

  const resumeRow = await insertResumeRecord(file, filePath, user.id)
  const result = analyzeResume(resumeText, jobDescription)
  const analysisRow = await insertAnalysisRecord({
    userId: user.id,
    resumeId: resumeRow.id,
    jobTitle: `${jobTitle || 'Untitled role'} - ${file.name}`,
    jobDescription,
    result,
  })
  return { ...analysisRow, result_json: result }
}
