/**
 * Date-safe helpers for ISO YYYY-MM-DD strings.
 * Parses as local calendar dates to prevent UTC timezone off-by-one shifts.
 */

export function parseISODate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return null
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

export function formatReleaseDate(isoDate, options = {}) {
  const date = parseISODate(isoDate)
  if (!date) return 'TBD'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(date)
}

export function formatLongDate(isoDate) {
  return formatReleaseDate(isoDate, { month: 'long' })
}

export function formatTodayLabel(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function getDaysFromToday(isoDate, referenceDate = new Date()) {
  const target = parseISODate(isoDate)
  if (!target) return null
  const startOfToday = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  )
  const diffMs = target.getTime() - startOfToday.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function formatRelativeCountdown(isoDate, referenceDate = new Date()) {
  const days = getDaysFromToday(isoDate, referenceDate)
  if (days === null) return ''
  if (days === 0) return 'Releasing today'
  if (days === 1) return 'Tomorrow'
  if (days > 1) return `In ${days} days`
  const absDays = Math.abs(days)
  if (absDays === 1) return 'Released yesterday'
  return `Released ${absDays} days ago`
}
