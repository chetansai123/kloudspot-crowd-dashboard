import { apiClient } from '@/lib/api-client'
import type {
  DemographicsResponse,
  DwellResponse,
  FootfallResponse,
  OccupancyResponse,
  RangeRequest,
} from '@/types/api'

const analytics =
  <T>(path: string) =>
  async (range: RangeRequest) => {
    const { data } = await apiClient.post<T>(`/analytics/${path}`, range)
    return data
  }

export const getFootfall = analytics<FootfallResponse>('footfall')
export const getDwell = analytics<DwellResponse>('dwell')
export const getOccupancy = analytics<OccupancyResponse>('occupancy')
export const getDemographics = analytics<DemographicsResponse>('demographics')
