import { useQuery } from '@tanstack/react-query'
import { useFilters } from '@/features/filters/context'
import { dayRanges } from '@/lib/time'
import type { RangeRequest } from '@/types/api'

export const REFRESH_MS = 30_000

export function useDayAnalytics<T>(name: string, fetcher: (range: RangeRequest) => Promise<T>) {
  const { site, date, isToday } = useFilters()

  return useQuery({
    queryKey: [name, site.siteId, date],
    queryFn: async () => {
      const ranges = dayRanges(date, site.timezone)
      const [current, previous] = await Promise.all([
        fetcher({ siteId: site.siteId, ...ranges.current }),
        fetcher({ siteId: site.siteId, ...ranges.previous }),
      ])
      return { current, previous }
    },
    refetchInterval: isToday ? REFRESH_MS : false,
  })
}
