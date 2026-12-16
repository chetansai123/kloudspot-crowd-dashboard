import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { FemaleIcon, MaleIcon } from '@/features/dashboard/components/PersonIcons'
import type { DemographicsBucket } from '@/types/api'

export function DemographicsDonut({ buckets }: { buckets: DemographicsBucket[] }) {
  const male = buckets.reduce((sum, bucket) => sum + bucket.male, 0)
  const female = buckets.reduce((sum, bucket) => sum + bucket.female, 0)
  const malePercent = Math.round((male / (male + female)) * 100)
  const slices = [
    { name: 'Males', value: malePercent, color: 'var(--color-male)', Icon: MaleIcon },
    { name: 'Females', value: 100 - malePercent, color: 'var(--color-female)', Icon: FemaleIcon },
  ]

  return (
    <div className="grid gap-3">
      <div className="relative">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={slices}
              dataKey="value"
              innerRadius={60}
              outerRadius={80}
              startAngle={105}
              endAngle={465}
              paddingAngle={4}
              cornerRadius={5}
              isAnimationActive={false}
            >
              {slices.map(({ name, color }) => (
                <Cell key={name} fill={color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>
        <p className="pointer-events-none absolute inset-0 grid place-content-center text-center text-xs text-muted">
          Total Crowd
          <span className="text-base font-semibold text-ink">100%</span>
        </p>
      </div>
      <ul className="grid gap-1 text-sm">
        {slices.map(({ name, value, color, Icon }) => (
          <li key={name} className="flex items-center gap-2">
            <Icon color={color} />
            <span>
              <strong>{value}%</strong> {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
