import * as pdfjs from 'pdfjs-dist'
import PdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?worker'

pdfjs.GlobalWorkerOptions.workerPort = new PdfWorker()

export const MAX_FILE_SIZE = 5 * 1024 * 1024

export function sanitizeFileName(name) {
  const clean = name.toLowerCase().replace(/[^a-z0-9.-]/g, '-')
  return clean.replace(/-+/g, '-').slice(0, 80)
}

export function validateResumeFile(file) {
  if (!file) return 'Please choose a resume PDF.'
  if (file.type !== 'application/pdf') return 'Resume must be a PDF file.'
  if (file.size > MAX_FILE_SIZE) return 'Resume PDF must be 5 MB or smaller.'
  return ''
}

export function validateJobFile(file) {
  if (!file) return ''
  const allowed = ['application/pdf', 'text/plain']
  if (!allowed.includes(file.type)) return 'Job file must be PDF or plain text.'
  if (file.size > MAX_FILE_SIZE) return 'Job file must be 5 MB or smaller.'
  return ''
}

export function validateMeaningfulText(text, label = 'Text') {
  const compact = text.replace(/\s+/g, ' ').trim()
  const words = compact.split(' ').filter(Boolean)
  if (words.length < 25) return `${label} needs at least 25 meaningful words.`
  if (new Set(compact.toLowerCase()).size < 10) return `${label} looks like filler text.`
  return ''
}

export async function extractPdfText(file) {
  const bytes = await file.arrayBuffer()
  const pdf = await pdfjs.getDocument({ data: bytes }).promise
  const pages = []

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum)
    const content = await page.getTextContent()
    pages.push(content.items.map((item) => item.str).join(' '))
  }

  const text = pages.join('\n').replace(/\s+/g, ' ').trim()
  if (!text) {
    throw new Error('No selectable text found. Scanned PDFs need OCR, which v1 does not support.')
  }
  return text
}

export async function readJobFile(file) {
  if (!file) return ''
  if (file.type === 'text/plain') return file.text()
  return extractPdfText(file)
}

export function uniqueResumePath(userId, fileName) {
  const safeName = sanitizeFileName(fileName).replace(/\.pdf$/i, '')
  return `${userId}/resumes/${crypto.randomUUID()}-${safeName}.pdf`
}
