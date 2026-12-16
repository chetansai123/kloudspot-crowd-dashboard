import { describe, expect, it } from 'vitest'
import { dayRanges, startOfDay, toDateKey } from '@/lib/time'

describe('time', () => {
  it('finds midnight in the site timezone', () => {
    expect(startOfDay('2026-12-16', 'Asia/Dubai')).toBe(Date.parse('2026-12-15T20:00:00Z'))
    expect(startOfDay('2026-12-16', 'Asia/Kolkata')).toBe(Date.parse('2026-12-15T18:30:00Z'))
  })

  it('handles a daylight saving change', () => {
    expect(startOfDay('2026-03-09', 'America/Los_Angeles')).toBe(Date.parse('2026-03-09T07:00:00Z'))
  })

  it('returns the calendar day of the site, not of the browser', () => {
    expect(toDateKey('Asia/Tokyo', Date.parse('2026-12-15T20:00:00Z'))).toBe('2026-12-16')
  })

  it('compares today with the same hours of yesterday', () => {
    const now = Date.parse('2026-12-16T08:00:00Z')
    const { current, previous } = dayRanges('2026-12-16', 'Asia/Dubai', now)
    expect(current.toUtc).toBe(now)
    expect(previous.toUtc).toBe(now - 86_400_000)
  })
})

describe('days with a clock change', () => {
  const later = Date.parse('2027-01-01T00:00:00Z')

  it.each([
    ['2026-03-08', 23],
    ['2026-11-01', 25],
  ])('covers all of %s in Los Angeles (%i hours)', (day, hours) => {
    const { current, previous } = dayRanges(day, 'America/Los_Angeles', later)
    expect(current.toUtc - current.fromUtc + 1).toBe(hours * 3_600_000)
    expect(previous.toUtc).toBeLessThan(current.fromUtc)
  })
})
