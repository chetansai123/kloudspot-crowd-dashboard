import { useSyncExternalStore } from 'react'
import { authToken } from '@/lib/auth-token'

export const useAuthToken = () => useSyncExternalStore(authToken.subscribe, authToken.get)
