import { beforeEach, describe, expect, it, vi } from 'vitest'
import { liveStore } from '@/stores/live-store'
import type { AlertEvent, LiveOccupancyEvent } from '@/types/api'

const alert = (eventId: string) => ({ eventId }) as AlertEvent
const reading = { siteId: 'mall', siteOccupancy: 7 } as LiveOccupancyEvent

describe('liveStore', () => {
  beforeEach(() => liveStore.reset())

  it('keeps the newest 500 alerts first', () => {
    for (let id = 0; id <= 500; id++) liveStore.addAlert(alert(String(id)))

    expect(liveStore.getAlerts()).toHaveLength(500)
    expect(liveStore.getAlerts()[0].eventId).toBe('500')
  })

  it('ignores an alert it already holds', () => {
    liveStore.addAlert(alert('1'))
    liveStore.addAlert(alert('1'))

    expect(liveStore.getAlerts()).toHaveLength(1)
  })

  it('forgets live readings when the connection drops', () => {
    liveStore.setOccupancy(reading)
    liveStore.setStatus('offline')

    expect(liveStore.getOccupancy('mall')).toBeUndefined()
  })

  it('notifies subscribers until they unsubscribe', () => {
    const listener = vi.fn()
    const unsubscribe = liveStore.subscribe(listener)
    liveStore.setOccupancy(reading)
    unsubscribe()
    liveStore.reset()

    expect(listener).toHaveBeenCalledTimes(1)
  })
})
