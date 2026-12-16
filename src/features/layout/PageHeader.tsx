import { DateFilter } from '@/features/filters/components/DateFilter'
import { useFilters } from '@/features/filters/context'

export function PageHeader({ title }: { title: string }) {
  const { site } = useFilters()

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-medium">{title}</h1>
        <p className="text-xs text-muted">Times in {site.timezone}</p>
      </div>
      <DateFilter />
    </div>
  )
}
