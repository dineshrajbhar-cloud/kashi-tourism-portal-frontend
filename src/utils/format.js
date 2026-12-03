const dateFormatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date)
}

/** Splits long text into paragraphs on blank lines (or single line breaks). */
export function toParagraphs(text) {
  if (!text) return []
  return text.split(/\n{2,}|\r\n\r\n/).map((part) => part.trim()).filter(Boolean)
}

export function formatCount(value) {
  return new Intl.NumberFormat('en-IN').format(value ?? 0)
}

/** Returns the URL only if it is a plain http(s) link, so odd values from the data are never used as a link. */
export function safeExternalUrl(value) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}
