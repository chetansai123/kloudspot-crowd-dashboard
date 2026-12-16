import { liveStore } from '@/features/live/store'
import { authToken } from '@/lib/auth-token'
import { queryClient } from '@/lib/query-client'

authToken.subscribe(() => {
  if (authToken.get()) return
  queryClient.clear()
  liveStore.reset()
})
