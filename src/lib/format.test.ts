import { describe, expect, it } from 'vitest'
import { formatDwellLong, formatDwellShort, initials, percentChange } from '@/lib/format'

describe('format', () => {
  it('formats dwell time as shown in the design', () => {
    expect(formatDwellLong(8.5)).toBe('08min 30sec')
    expect(formatDwellShort(20)).toBe('00:20')
    expect(formatDwellShort(null)).toBe('--')
  })

  it('has no percentage change without a baseline', () => {
    expect(percentChange(10, 0)).toBeNull()
    expect(percentChange(110, 100)).toBe(10)
  })

  it('builds initials without honorifics', () => {
    expect(initials('Mr. Charles Schowalter')).toBe('CS')
  })
})
