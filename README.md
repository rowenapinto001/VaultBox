# ResumeLens AI

Secure resume analyzer built with React, Vite, Tailwind CSS, Supabase Auth,
Supabase Postgres, private Supabase Storage, and a free rule-based analyzer.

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
supabase/sql          Tables, RLS, storage policies
```

## Supabase SQL

Run `supabase/sql/schema.sql` for `resumes`, `analyses`, and RLS policies.
Run `supabase/sql/storage.sql` for the private `resume-files` bucket and
storage policies.

## Security Notes

- Never use the service role key in React.
- Keep resumes in a private bucket.
- Paths are scoped as `user-id/resumes/unique-file-name.pdf`.
- RLS lets users select, insert, and delete only their own rows.
- Storage policies let users read, upload, and delete only their own files.
- Frontend checks improve UX; Supabase policies are the real boundary.
- The app never uses `dangerouslySetInnerHTML`.

## Rule-Based Analyzer

The analyzer extracts selectable PDF text with `pdfjs-dist`, compares it with
the job description, and returns:

- ATS score and match score out of 100
- matching and missing skills
- found and missing keywords
- strengths, weaknesses, suggestions, summary rewrite, and recommendation

It scores skill overlap, keyword coverage, action verbs, and measurable impact.
Scanned/image PDFs return a clear OCR-not-supported message.

## Optional AI Upgrade Path

This app does not need an AI API key. The shipped analyzer is rule-based.

Later, you can add a Supabase Edge Function or Node backend for OpenAI, Gemini,
Groq, or a local model gateway. Store provider keys server-side only:

```bash
supabase secrets set AI_PROVIDER_API_KEY=...
```

The React app should call the Edge Function with the user's JWT. Keep provider
requests, prompts, and API keys server-side only.

## Deployment Env Vars

For Vercel or Netlify set:

```bash
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

No AI provider key is required for this version. If you add AI later, keep that
key out of Vite and React.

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
- RLS error: rerun `schema.sql` and confirm the user is logged in.
- Storage error: rerun `storage.sql` and confirm the bucket is private.
- Empty resume text: use a selectable-text PDF.
- Network failure: retry after checking Supabase project status and session.
