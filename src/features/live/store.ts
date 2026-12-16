import type { AlertEvent, LiveOccupancyEvent } from '@/types/api'

export type LiveStatus = 'connecting' | 'live' | 'offline'

const MAX_ALERTS = 500
const listeners = new Set<() => void>()

let status: LiveStatus = 'connecting'
let alerts: AlertEvent[] = []
let occupancy: Partial<Record<string, LiveOccupancyEvent>> = {}

const notify = () => listeners.forEach((listener) => listener())

export const liveStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getStatus: () => status,
  getAlerts: () => alerts,
  getOccupancy: (siteId: string) => occupancy[siteId],
  setStatus: (nextStatus: LiveStatus) => {
    status = nextStatus
    if (nextStatus === 'offline') occupancy = {}
    notify()
  },
  addAlert: (alert: AlertEvent) => {
    alerts = [alert, ...alerts].slice(0, MAX_ALERTS)
    notify()
  },
  setOccupancy: (event: LiveOccupancyEvent) => {
    occupancy = { ...occupancy, [event.siteId]: event }
    notify()
  },
  reset: () => {
    status = 'connecting'
    alerts = []
    occupancy = {}
    notify()
  },
}
