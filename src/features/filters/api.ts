import { apiClient } from '@/lib/api-client'
import type { Site } from '@/types/api'

export async function getSites() {
  const { data } = await apiClient.get<Site[]>('/sites')
  return data
}
