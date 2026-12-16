import { describe, expect, it } from 'vitest'
import {
  averageOccupancy,
  freshLive,
  latestOccupancy,
  trimLeadingEmpty,
} from '@/features/dashboard/buckets'
import type { LiveOccupancyEvent } from '@/types/api'

const buckets = [0, 10, 0, 20].map((avg, hour) => ({ utc: hour * 100, local: '', avg }))
const live = (ts: number) => ({ ts, siteOccupancy: 5 }) as LiveOccupancyEvent

describe('occupancy buckets', () => {
  it('drops only the empty hours before the first reading', () => {
    expect(trimLeadingEmpty(buckets, (bucket) => bucket.avg)).toEqual(buckets.slice(1))
    expect(trimLeadingEmpty(buckets, () => 0)).toEqual([])
  })

  it('averages the occupied hours', () => {
    expect(averageOccupancy(buckets)).toBe(15)
    expect(averageOccupancy([])).toBe(0)
  })

  it('takes the latest hour', () => {
    expect(latestOccupancy(buckets)).toBe(20)
    expect(latestOccupancy([])).toBe(0)
  })

  it('ignores a live reading older than the latest hour', () => {
    expect(freshLive(live(299), buckets)).toBeUndefined()
    expect(freshLive(live(301), buckets)?.siteOccupancy).toBe(5)
    expect(freshLive(undefined, buckets)).toBeUndefined()
  })
})
