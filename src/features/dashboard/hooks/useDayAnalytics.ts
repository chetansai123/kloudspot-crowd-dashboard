import { useQuery } from '@tanstack/react-query'
import { useFilters } from '@/filters/context'
import { getDemographics } from '@/features/dashboard/api'
import { dayRanges } from '@/lib/time'
import type { RangeRequest } from '@/types/api'

const REFRESH_MS = 30_000

type DayRanges = ReturnType<typeof dayRanges>

function useDayQuery<T>(name: string, load: (siteId: string, ranges: DayRanges) => Promise<T>) {
  const { site, date, isToday } = useFilters()

  return useQuery({
    queryKey: [name, site.siteId, date],
    queryFn: () => load(site.siteId, dayRanges(date, site.timezone)),
    refetchInterval: isToday ? REFRESH_MS : false,
  })
}

export const useDayAnalytics = <T>(name: string, fetcher: (range: RangeRequest) => Promise<T>) =>
  useDayQuery(name, async (siteId, ranges) => {
    const [current, previous] = await Promise.all([
      fetcher({ siteId, ...ranges.current }),
      fetcher({ siteId, ...ranges.previous }),
    ])
    return { current, previous }
  })

export const useDemographics = () =>
  useDayQuery('demographics', (siteId, { current }) => getDemographics({ siteId, ...current }))
