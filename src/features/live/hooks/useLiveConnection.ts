import { useEffect } from 'react'
import { io, type Socket } from 'socket.io-client'
import { env } from '@/config/env'
import { authToken } from '@/lib/auth-token'
import { liveStore } from '@/stores/live-store'
import type { AlertEvent, LiveOccupancyEvent } from '@/types/api'

type LiveEvents = {
  alert: (event: AlertEvent) => void
  live_occupancy: (event: LiveOccupancyEvent) => void
}

export function useLiveConnection() {
  useEffect(() => {
    const socket: Socket<LiveEvents> = io(env.apiUrl, { auth: { token: authToken.get() } })
    socket.on('connect', () => liveStore.setStatus('live'))
    socket.on('disconnect', (reason) => {
      liveStore.setStatus('offline')
      if (reason === 'io server disconnect') socket.connect()
    })
    socket.on('connect_error', (error) => {
      if (error.message === 'Authentication error') authToken.clear()
      else liveStore.setStatus('offline')
    })
    socket.on('alert', liveStore.addAlert)
    socket.on('live_occupancy', liveStore.setOccupancy)

    return () => {
      socket.off()
      socket.disconnect()
    }
  }, [])
}
