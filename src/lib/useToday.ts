import { useSyncExternalStore } from 'react'
import { toDateKey } from '@/lib/time'

const CHECK_MS = 30_000

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_MS)
  return () => clearInterval(timer)
}

export const useToday = (timeZone: string) =>
  useSyncExternalStore(subscribe, () => toDateKey(timeZone))
