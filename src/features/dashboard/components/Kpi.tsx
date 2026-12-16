import { useFilters } from '@/filters/context'
import { TrendIcon } from '@/features/dashboard/components/TrendIcon'
import { percentChange } from '@/lib/format'

type Props = {
  label: string
  current: number
  previous: number
  format: (value: number) => string
}

export function Kpi({ label, current, previous, format }: Props) {
  const { isToday } = useFilters()
  const change = percentChange(current, previous)
  const comparedTo = isToday ? 'yesterday' : 'the previous day'

  return (
    <div>
      <h3 className="text-base font-medium">{label}</h3>
      <p className="my-2 text-2xl font-medium tabular-nums">{format(current)}</p>
      {change === null ? (
        <p className="text-sm font-light">
          No data for {isToday ? 'this time yesterday' : comparedTo}
        </p>
      ) : (
        <p className="grid gap-1 text-sm font-light">
          <TrendIcon down={change < 0} />
          {change === 0
            ? `Same as ${comparedTo}`
            : `${Math.abs(change)}% ${change > 0 ? 'More' : 'Less'} than ${comparedTo}`}
        </p>
      )}
    </div>
  )
}
