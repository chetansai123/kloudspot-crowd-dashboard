import { useEffect } from 'react'
import { io } from 'socket.io-client'
import { env } from '@/config/env'
import { liveStore } from '@/features/live/store'
import { authToken } from '@/lib/auth-token'

export function useLiveConnection() {
  useEffect(() => {
    const socket = io(env.apiUrl, { auth: { token: authToken.get() } })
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
