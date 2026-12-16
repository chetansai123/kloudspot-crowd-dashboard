const DAY_MS = 86_400_000

export const utcMidnight = (dateKey: string) => Date.parse(`${dateKey}T00:00:00Z`)

const format = (utc: number, options: Intl.DateTimeFormatOptions, locale = 'en-US') =>
  new Intl.DateTimeFormat(locale, options).format(utc)

export const toDateKey = (timeZone: string, utc = Date.now()) =>
  format(utc, { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }, 'en-CA')

export const formatTime = (utc: number, timeZone: string) =>
  format(utc, { timeZone, hour: '2-digit', minute: '2-digit' })

export const formatClock = (utc: number, timeZone: string) =>
  format(utc, { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }, 'en-GB')

export const formatHour = (utc: number, timeZone: string) =>
  format(utc, { timeZone, hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }, 'en-GB')

export const formatLongDate = (utc: number, timeZone: string) =>
  format(utc, { timeZone, month: 'long', day: '2-digit', year: 'numeric' }).replace(',', '')

function offsetMs(utc: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(utc)
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value)
  const wallClock = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour'),
    get('minute'),
    get('second'),
  )
  return wallClock - Math.floor(utc / 1000) * 1000
}

export function startOfDay(dateKey: string, timeZone: string) {
  const midnight = utcMidnight(dateKey)
  const guess = midnight - offsetMs(midnight, timeZone)
  return midnight - offsetMs(guess, timeZone)
}

export const shiftDateKey = (dateKey: string, days: number) =>
  new Date(utcMidnight(dateKey) + days * DAY_MS).toISOString().slice(0, 10)

export function dayRanges(dateKey: string, timeZone: string, now = Date.now()) {
  const fromUtc = startOfDay(dateKey, timeZone)
  const toUtc = Math.min(now, startOfDay(shiftDateKey(dateKey, 1), timeZone) - 1)
  const previousFrom = startOfDay(shiftDateKey(dateKey, -1), timeZone)

  return {
    current: { fromUtc, toUtc },
    previous: {
      fromUtc: previousFrom,
      toUtc: Math.min(previousFrom + (toUtc - fromUtc), fromUtc - 1),
    },
  }
}
