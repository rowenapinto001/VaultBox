import { mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const outDir = join(process.cwd(), 'test-data', 'resumes')
mkdirSync(outDir, { recursive: true })

const resumes = [
  ['frontend-strong', 'Maya Patel', 'Frontend Developer', ['React', 'JavaScript', 'Tailwind', 'REST API', 'Testing'], ['Built dashboards that reduced review time by 32%.', 'Improved accessibility score from 71 to 96.']],
  ['frontend-weak', 'Noah Brooks', 'Junior Web Assistant', ['HTML', 'CSS', 'WordPress'], ['Updated landing pages for small business clients.', 'Helped QA check links and images.']],
  ['backend-node', 'Aria Chen', 'Node.js Backend Developer', ['Node', 'Express', 'Postgres', 'SQL', 'Docker', 'Authentication'], ['Created REST APIs serving 80k requests per day.', 'Reduced database query time by 41%.']],
  ['data-analyst', 'Liam Carter', 'Data Analyst', ['SQL', 'Python', 'Analytics', 'Dashboarding', 'A/B Testing'], ['Built weekly KPI reports for sales leadership.', 'Increased forecast accuracy by 18%.']],
  ['fullstack-supabase', 'Sofia Rivera', 'Full Stack Developer', ['React', 'Supabase', 'Postgres', 'Authentication', 'Storage', 'Security'], ['Launched an authenticated client portal in 6 weeks.', 'Designed RLS policies for private customer records.']],
  ['product-manager', 'Ethan Miller', 'Product Manager', ['Roadmaps', 'Analytics', 'Stakeholders', 'User Research'], ['Led discovery interviews with 45 users.', 'Improved activation rate by 12%.']],
  ['devops-cloud', 'Priya Nair', 'DevOps Engineer', ['AWS', 'Docker', 'Git', 'CI/CD', 'Security'], ['Reduced deployment failures by 37%.', 'Created monitoring alerts for production services.']],
  ['security-focused', 'Omar Hassan', 'Application Security Engineer', ['Security', 'Authentication', 'API', 'Testing', 'Docker'], ['Performed threat modeling for payment workflows.', 'Reduced critical findings from 9 to 1.']],
  ['career-changer', 'Grace Kim', 'Career Changer Developer', ['JavaScript', 'React', 'Git', 'SQL'], ['Built 5 portfolio projects with responsive interfaces.', 'Created a job tracker using React and Supabase.']],
  ['generic-low-match', 'Ben Walker', 'Operations Coordinator', ['Scheduling', 'Excel', 'Customer Support'], ['Managed office supply workflows.', 'Coordinated vendor calls and weekly reports.']],
]

for (const [slug, name, title, skills, bullets] of resumes) {
  const html = page({ name, title, skills, bullets })
  writeFileSync(join(outDir, `${slug}.html`), html)
}

execFileSync('libreoffice', [
  '--headless',
  '--convert-to',
  'pdf',
  '--outdir',
  outDir,
  ...resumes.map(([slug]) => join(outDir, `${slug}.html`)),
], { stdio: 'inherit' })

function page({ name, title, skills, bullets }) {
  return `<!doctype html>
<html>
<head><meta charset="utf-8"><style>
body{font-family:Arial,sans-serif;color:#172033;line-height:1.45;margin:42px}
h1{font-size:30px;margin:0;color:#065f46} h2{font-size:15px;margin-top:22px;border-bottom:1px solid #ccc}
p,li{font-size:12px}.role{font-size:17px;font-weight:bold;margin-top:4px}.muted{color:#475569}
</style></head>
<body>
<h1>${name}</h1>
<p class="role">${title}</p>
<p class="muted">demo@example.com | Portfolio: example.dev | GitHub: example</p>
<h2>Professional Summary</h2>
<p>${name} is a ${title} with practical experience in ${skills.join(', ')}. Focused on clear communication, reliable delivery, and measurable product impact.</p>
<h2>Skills</h2>
<p>${skills.join(' | ')}</p>
<h2>Experience</h2>
<ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
<ul><li>Collaborated with cross-functional teams to plan, build, test, and improve user-facing systems.</li></ul>
<h2>Projects</h2>
<ul><li>ResumeLens-style project using ${skills.slice(0, 3).join(', ')} with documented decisions and testing notes.</li></ul>
<h2>Education</h2>
<p>Certificate in Web Application Development, 2025</p>
</body></html>`
}
