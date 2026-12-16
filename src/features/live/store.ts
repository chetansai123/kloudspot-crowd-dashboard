import type { AlertEvent, LiveOccupancyEvent } from '@/types/api'

const MAX_ALERTS = 500
const listeners = new Set<() => void>()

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
  getAlerts: () => alerts,
  getOccupancy: (siteId: string) => occupancy[siteId],
  addAlert: (alert: AlertEvent) => {
    alerts = [alert, ...alerts].slice(0, MAX_ALERTS)
    notify()
  },
  setOccupancy: (event: LiveOccupancyEvent) => {
    occupancy = { ...occupancy, [event.siteId]: event }
    notify()
  },
  reset: () => {
    alerts = []
    occupancy = {}
    notify()
  },
}
