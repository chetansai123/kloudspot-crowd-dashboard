import { DataState } from '@/components/DataState'
import { EntriesTable } from '@/features/entries/components/EntriesTable'
import { Pagination } from '@/features/entries/components/Pagination'
import { useEntryExit } from '@/features/entries/hooks/useEntryExit'
import { PageHeader } from '@/components/PageHeader'
import { useFilters } from '@/filters/context'

function Entries() {
  const { site } = useFilters()
  const { query, page, totalPages, goToPage } = useEntryExit()

  return (
    <>
      <DataState
        query={query}
        isEmpty={({ records }) => records.length === 0}
        emptyMessage="No entries recorded for this day."
        className="h-96"
      >
        {({ records }) => (
          <div
            aria-busy={query.isPlaceholderData}
            className={query.isPlaceholderData ? 'opacity-50' : ''}
          >
            <EntriesTable records={records} timeZone={site.timezone} />
          </div>
        )}
      </DataState>
      {totalPages > 0 && <Pagination page={page} totalPages={totalPages} onChange={goToPage} />}
    </>
  )
}

export default function CrowdEntriesPage() {
  const { site, date } = useFilters()

  return (
    <>
      <PageHeader title="Crowd Entries" />
      <Entries key={`${site.siteId}-${date}`} />
    </>
  )
}
