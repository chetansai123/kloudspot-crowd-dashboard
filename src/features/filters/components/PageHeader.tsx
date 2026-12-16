import { DateFilter } from '@/features/filters/components/DateFilter'

export function PageHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-xl font-semibold">{title}</h1>
      <DateFilter />
    </div>
  )
}
