import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getEntryExit } from '@/features/entries/api'
import { useFilters } from '@/features/filters/context'
import { dayRanges } from '@/lib/time'

const PAGE_SIZE = 10

export function useEntryExit() {
  const { site, date, today } = useFilters()
  const [{ page, anchor }, setView] = useState(() => ({ page: 1, anchor: Date.now() }))

  const query = useQuery({
    queryKey: ['entry-exit', site.siteId, date, page, page === 1 ? null : anchor],
    queryFn: () =>
      getEntryExit({
        siteId: site.siteId,
        ...dayRanges(date, site.timezone, page === 1 ? Date.now() : anchor).current,
        pageSize: PAGE_SIZE,
        pageNumber: page,
      }),
    placeholderData: keepPreviousData,
    refetchInterval: page === 1 && date === today ? 15_000 : false,
  })

  const goToPage = (nextPage: number) =>
    setView((view) => ({
      page: nextPage,
      anchor: view.page === 1 ? (query.data?.toUtc ?? Date.now()) : view.anchor,
    }))

  return { query, page, goToPage }
}
