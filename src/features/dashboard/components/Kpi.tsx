import { TrendIcon } from '@/features/dashboard/components/TrendIcon'
import { percentChange } from '@/lib/format'

type Props = { label: string; value: string; current: number; previous: number; isToday: boolean }

export function Kpi({ label, value, current, previous, isToday }: Props) {
  const change = percentChange(current, previous)
  const comparedTo = isToday ? 'yesterday' : 'the previous day'

  return (
    <div>
      <h3 className="text-base font-medium">{label}</h3>
      <p className="my-2 text-2xl font-medium tabular-nums">{value}</p>
      {change === null ? (
        <p className="text-sm font-light text-ink">
          No data for {isToday ? 'this time yesterday' : comparedTo}
        </p>
      ) : (
        <p className="grid gap-1 text-sm font-light text-ink">
          <TrendIcon down={change < 0} />
          {change === 0
            ? `Same as ${comparedTo}`
            : `${Math.abs(change)}% ${change > 0 ? 'More' : 'Less'} than ${comparedTo}`}
        </p>
      )}
    </div>
  )
}
