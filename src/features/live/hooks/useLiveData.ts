import { useMemo, useSyncExternalStore } from 'react'
import { liveStore } from '@/features/live/store'

export const useLiveStatus = () => useSyncExternalStore(liveStore.subscribe, liveStore.getStatus)

export const useLiveOccupancy = (siteId: string) =>
  useSyncExternalStore(liveStore.subscribe, () => liveStore.getOccupancy(siteId))

export function useAlerts(siteId: string) {
  const alerts = useSyncExternalStore(liveStore.subscribe, liveStore.getAlerts)
  return useMemo(() => alerts.filter((alert) => alert.siteId === siteId), [alerts, siteId])
}
