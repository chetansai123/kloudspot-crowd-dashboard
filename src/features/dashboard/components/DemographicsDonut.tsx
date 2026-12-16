import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { FemaleIcon, MaleIcon } from '@/features/dashboard/components/PersonIcons'
import type { DemographicsBucket } from '@/types/api'

export function DemographicsDonut({ buckets }: { buckets: DemographicsBucket[] }) {
  const male = buckets.reduce((sum, bucket) => sum + bucket.male, 0)
  const female = buckets.reduce((sum, bucket) => sum + bucket.female, 0)
  const malePercent = Math.round((male / (male + female)) * 100)
  const slices = [
    { name: 'Males', value: malePercent, fill: 'var(--color-male)', Icon: MaleIcon },
    { name: 'Females', value: 100 - malePercent, fill: 'var(--color-female)', Icon: FemaleIcon },
  ]

  return (
    <div className="grid gap-3">
      <div className="relative">
        <ResponsiveContainer width="100%" height={190}>
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              innerRadius={66}
              outerRadius={88}
              startAngle={105}
              endAngle={465}
              paddingAngle={4}
              cornerRadius={5}
              isAnimationActive={false}
            />
            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>
        <p className="pointer-events-none absolute inset-0 grid place-content-center text-center text-xs text-muted">
          Total Crowd
          <span className="text-base font-semibold text-ink">100%</span>
        </p>
      </div>
      <ul className="grid gap-1 text-sm">
        {slices.map(({ name, value, fill, Icon }) => (
          <li key={name} className="flex items-center gap-2">
            <Icon color={fill} />
            <span>
              <strong>{value}%</strong> {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
