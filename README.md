# ResumeLens AI

Secure resume analyzer built with React, Vite, Tailwind CSS, Supabase Auth,
Postgres, private Storage, and a free rule-based analyzer.

## Setup Commands

```bash
npm install
cp .env.example .env
npm run dev
```

Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.

## Project Structure

```text
src/components        UI pieces
src/context           Auth provider
src/hooks             Upload and analysis workflow
src/lib               Supabase client
src/pages             App routes
src/utils             File checks, PDF parsing, scoring
```

## Supabase Setup

Create `resumes` and `analyses` tables, enable RLS, and create a private
`resume-files` bucket. Policies should limit users to their own rows and files.

## Security Notes

- Never use the service role key in React.
- Keep resumes in a private bucket.
- Paths are scoped as `user-id/resumes/unique-file-name.pdf`.
- RLS lets users select, insert, and delete only their own rows.
- Storage policies let users read, upload, and delete only their own files.
- Frontend checks improve UX; Supabase policies are the real boundary.
- The app never uses `dangerouslySetInnerHTML`.

## Rule-Based Analyzer

The analyzer extracts selectable PDF text, compares it with the job description,
and returns:

- ATS score and match score out of 100
- matching and missing skills
- found and missing keywords
- strengths, weaknesses, suggestions, summary rewrite, and recommendation

It scores skill overlap, keyword coverage, action verbs, and measurable impact.
Scanned/image PDFs return a clear OCR-not-supported message.

## Deployment Env Vars

For Vercel or Netlify set:

```bash
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

No AI key is required. If you add AI later, keep that key out of Vite and React.

Add this password-reset redirect URL in Supabase Auth settings:

```bash
https://resumelens-ai.vercel.app/reset-password
```

## Testing Checklist

- `npm run build` succeeds.
- Signup/login works and dashboard is protected.
- Wrong file type and files over 5 MB are rejected.
- Empty or very short job descriptions are rejected.
- Scanned PDFs show the OCR limitation.
- Analysis saves to history, opens, and deletes.
- A second user cannot read another user's rows or files.
- Duplicate analyze clicks are blocked while loading.

## Troubleshooting

- Missing env: copy `.env.example` to `.env` and restart Vite.
- RLS error: confirm table policies exist and the user is logged in.
- Storage error: confirm `resume-files` exists, is private, and has policies.
- Empty resume text: use a selectable-text PDF.
- Network failure: retry after checking Supabase project status and session.
