import { apiClient } from '@/lib/api-client'
import type { EntryExitRequest, EntryExitResponse } from '@/types/api'

export async function getEntryExit(request: EntryExitRequest) {
  const { data } = await apiClient.post<EntryExitResponse>('/analytics/entry-exit', request)
  return data
}
