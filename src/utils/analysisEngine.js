const SKILLS = [
  'javascript', 'react', 'node', 'express', 'python', 'sql', 'postgres',
  'supabase', 'aws', 'docker', 'git', 'rest', 'api', 'tailwind', 'testing',
  'security', 'authentication', 'database', 'typescript', 'analytics',
]

const ACTION_WORDS = ['built', 'created', 'improved', 'reduced', 'increased', 'led', 'designed']

function words(text) {
  return text.toLowerCase().match(/[a-z][a-z+#.-]{2,}/g) ?? []
}

function unique(list) {
  return [...new Set(list)]
}

function topKeywords(text) {
  const stop = new Set(['and', 'the', 'with', 'for', 'you', 'are', 'this', 'that', 'will'])
  const counts = words(text).filter((w) => !stop.has(w))
  return unique(counts).sort((a, b) => counts.filter((w) => w === b).length - counts.filter((w) => w === a).length).slice(0, 18)
}

function scorePercent(found, total) {
  if (!total) return 0
  return Math.min(100, Math.round((found / total) * 100))
}

export function analyzeResume(resumeText, jobDescription) {
  const resume = resumeText.toLowerCase()
  const job = jobDescription.toLowerCase()
  const jobSkills = SKILLS.filter((skill) => job.includes(skill))
  const matchingSkills = jobSkills.filter((skill) => resume.includes(skill))
  const missingSkills = jobSkills.filter((skill) => !resume.includes(skill))
  const jobKeywords = topKeywords(job)
  const keywordsFound = jobKeywords.filter((word) => resume.includes(word))
  const keywordsMissing = jobKeywords.filter((word) => !resume.includes(word))
  const actionScore = ACTION_WORDS.some((word) => resume.includes(word)) ? 15 : 0
  const metricScore = /\d+%|\$\d+|\d+\+/.test(resume) ? 15 : 0
  const atsScore = Math.min(100, scorePercent(keywordsFound.length, jobKeywords.length) * 0.7 + actionScore + metricScore)
  const matchScore = Math.round(scorePercent(matchingSkills.length, jobSkills.length) * 0.65 + scorePercent(keywordsFound.length, jobKeywords.length) * 0.35)
  const recommendation = matchScore >= 75 ? 'Strong Match' : matchScore >= 45 ? 'Moderate Match' : 'Weak Match'

  return {
    atsScore: Math.round(atsScore),
    matchScore,
    matchingSkills,
    missingSkills,
    keywordsFound,
    keywordsMissing,
    strengths: buildStrengths(matchingSkills, keywordsFound, resume),
    weaknesses: buildWeaknesses(missingSkills, keywordsMissing, resume),
    roleFitSummary: `${recommendation}: your resume matches ${matchingSkills.length} key skills and ${keywordsFound.length} important job keywords.`,
    suggestions: buildSuggestions(missingSkills, keywordsMissing),
    summaryRewrite: `Results-driven candidate with experience in ${matchingSkills.slice(0, 4).join(', ') || 'relevant tools'}, focused on measurable impact and role-aligned delivery.`,
    projectImprovements: missingSkills.slice(0, 4).map((skill) => `Add a project bullet showing practical ${skill} experience.`),
    recommendation,
  }
}

function buildStrengths(skills, keywords, resume) {
  return [
    skills.length ? `Relevant skills found: ${skills.slice(0, 6).join(', ')}.` : 'Resume has transferable experience to refine.',
    keywords.length ? 'Several job-description keywords are already present.' : 'Core profile can be retuned for this role.',
    /\d+%|\$\d+|\d+\+/.test(resume) ? 'Includes measurable outcomes.' : 'Experience can be strengthened with metrics.',
  ]
}

function buildWeaknesses(skills, keywords, resume) {
  return [
    skills.length ? `Missing target skills: ${skills.slice(0, 6).join(', ')}.` : 'No major skill gaps found in the tracked set.',
    keywords.length ? 'Some important job keywords are absent.' : 'Keyword coverage is solid.',
    ACTION_WORDS.some((word) => resume.includes(word)) ? 'Action verbs are present.' : 'Use stronger action verbs in bullets.',
  ]
}

function buildSuggestions(skills, keywords) {
  return [
    'Mirror the job title and top responsibilities naturally in your summary.',
    `Add these skills where truthful: ${skills.slice(0, 6).join(', ') || 'no major gaps'}.`,
    `Work in missing keywords: ${keywords.slice(0, 8).join(', ') || 'keyword coverage looks good'}.`,
    'Convert duties into impact bullets with numbers, scope, and tools used.',
  ]
}
