import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getEntryExit } from '@/features/entries/api'
import { useFilters } from '@/filters/context'
import { dayRanges } from '@/lib/time'

const PAGE_SIZE = 10

export function useEntryExit() {
  const { site, date, today } = useFilters()
  const [{ page, anchor }, setView] = useState<{ page: number; anchor?: number }>({ page: 1 })

  const query = useQuery({
    queryKey: ['entry-exit', site.siteId, date, page, anchor],
    queryFn: () =>
      getEntryExit({
        siteId: site.siteId,
        ...dayRanges(date, site.timezone, anchor).current,
        pageSize: PAGE_SIZE,
        pageNumber: page,
      }),
    placeholderData: keepPreviousData,
    refetchInterval: page === 1 && date === today ? 15_000 : false,
  })

  const goToPage = (nextPage: number) =>
    setView((view) => ({
      page: nextPage,
      anchor: nextPage === 1 ? undefined : (view.anchor ?? query.data?.toUtc ?? Date.now()),
    }))

  return { query, page, goToPage }
}
