import { describe, expect, it } from 'vitest'
import { pageItems } from '@/features/entries/pagination'

describe('pageItems', () => {
  it('lists every page when there are few', () => {
    expect(pageItems(1, 3)).toEqual([1, 2, 3])
  })

  it('collapses distant pages', () => {
    expect(pageItems(1, 5)).toEqual([1, 2, 3, 'gap', 5])
    expect(pageItems(1, 2119)).toEqual([1, 2, 3, 'gap', 2119])
    expect(pageItems(3, 2119)).toEqual([1, 2, 3, 4, 'gap', 2119])
    expect(pageItems(50, 2119)).toEqual([1, 'gap', 49, 50, 51, 'gap', 2119])
    expect(pageItems(2119, 2119)).toEqual([1, 'gap', 2117, 2118, 2119])
  })
})
