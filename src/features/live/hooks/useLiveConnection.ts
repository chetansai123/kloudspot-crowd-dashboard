import { useEffect } from 'react'
import { io } from 'socket.io-client'
import { env } from '@/config/env'
import { liveStore } from '@/features/live/store'
import { authToken } from '@/lib/auth-token'

export function useLiveConnection() {
  useEffect(() => {
    const socket = io(env.apiUrl, { auth: { token: authToken.get() } })
    socket.on('alert', liveStore.addAlert)
    socket.on('live_occupancy', liveStore.setOccupancy)

    return () => {
      socket.disconnect()
    }
  }, [])
}
