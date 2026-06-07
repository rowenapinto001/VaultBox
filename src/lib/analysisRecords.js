import { supabase } from './supabase.js'

export async function insertResumeRecord(file, filePath, userId) {
  const { data, error } = await supabase
    .from('resumes')
    .insert({ user_id: userId, file_name: file.name, file_path: filePath, file_size: file.size })
    .select('id')
    .single()
  if (error) throw new Error('Resume metadata could not be saved.')
  return data
}

export async function insertAnalysisRecord({ userId, resumeId, jobTitle, jobDescription, result }) {
  const { data, error } = await supabase
    .from('analyses')
    .insert({
      user_id: userId,
      resume_id: resumeId,
      job_title: jobTitle || 'Untitled role',
      job_description: jobDescription,
      ats_score: result.atsScore,
      match_score: result.matchScore,
      result_json: result,
    })
    .select('*')
    .single()
  if (error) throw new Error('Analysis could not be saved.')
  return data
}
