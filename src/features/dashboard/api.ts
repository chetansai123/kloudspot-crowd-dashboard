import { apiClient } from '@/lib/api-client'
import type {
  DemographicsResponse,
  DwellResponse,
  FootfallResponse,
  OccupancyResponse,
  RangeRequest,
} from '@/types/api'

const createAnalyticsRequest =
  <T>(path: string) =>
  async (range: RangeRequest) => {
    const { data } = await apiClient.post<T>(`/analytics/${path}`, range)
    return data
  }

export const getFootfall = createAnalyticsRequest<FootfallResponse>('footfall')
export const getDwell = createAnalyticsRequest<DwellResponse>('dwell')
export const getOccupancy = createAnalyticsRequest<OccupancyResponse>('occupancy')
export const getDemographics = createAnalyticsRequest<DemographicsResponse>('demographics')
