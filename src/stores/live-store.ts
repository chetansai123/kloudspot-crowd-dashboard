import { createEmitter } from '@/lib/emitter'
import type { AlertEvent, LiveOccupancyEvent } from '@/types/api'

type LiveStatus = 'connecting' | 'live' | 'offline'

const MAX_ALERTS = 500
const { notify, subscribe } = createEmitter()

let status: LiveStatus = 'connecting'
let alerts: AlertEvent[] = []
let occupancy: Partial<Record<string, LiveOccupancyEvent>> = {}

export const liveStore = {
  subscribe,
  getStatus: () => status,
  getAlerts: () => alerts,
  getOccupancy: (siteId: string) => occupancy[siteId],
  setStatus: (nextStatus: LiveStatus) => {
    status = nextStatus
    if (nextStatus === 'offline') occupancy = {}
    notify()
  },
  addAlert: (alert: AlertEvent) => {
    if (alerts.some(({ eventId }) => eventId === alert.eventId)) return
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
