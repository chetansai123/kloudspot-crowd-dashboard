import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatHour, formatTime } from '@/lib/time'

const MINUTE_MS = 60_000
const HOUR_MS = 60 * MINUTE_MS
const tick = { fontSize: 12, fill: 'var(--color-muted)' }

type Series = { key: string; name: string; color: string }

type Props = {
  data: ({ utc: number } & Record<string, unknown>)[]
  series: Series[]
  timeZone: string
  liveAt?: number
}

function LiveBadge({ viewBox }: { viewBox?: { x?: number; y?: number } }) {
  const { x = 0, y = 0 } = viewBox ?? {}
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-9} y={-6} width={18} height={34} rx={3} fill="var(--color-down)" />
      <text
        transform="translate(0, 11) rotate(-90)"
        textAnchor="middle"
        dy={3}
        fill="#fff"
        fontSize={9}
      >
        LIVE
      </text>
    </g>
  )
}

function describe(data: Props['data'], series: Series[]) {
  return series
    .map(({ key, name }) => {
      const values = data.map((point) => Math.round(Number(point[key])))
      return `${name}: between ${Math.min(...values)} and ${Math.max(...values)}, latest ${values.at(-1)}`
    })
    .join('. ')
}

export function TimeSeriesChart({ data, series, timeZone, liveAt }: Props) {
  const start = data[0].utc
  const end = data[data.length - 1].utc + HOUR_MS
  const minutesPastHour = Number(formatHour(start, timeZone).split(':')[1])
  const firstTick = start + ((60 - minutesPastHour) % 60) * MINUTE_MS
  const ticks = Array.from(
    { length: Math.floor((end - firstTick) / HOUR_MS) + 1 },
    (_, index) => firstTick + index * HOUR_MS,
  )

  return (
    <figure aria-label={describe(data, series)}>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 12, right: 8, bottom: 20, left: 0 }}>
          <defs>
            {series.map(({ key, color }) => (
              <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.18} />
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke="var(--color-line)" strokeDasharray="4 4" />
          <XAxis
            dataKey="utc"
            type="number"
            domain={[start, end]}
            ticks={ticks}
            interval="preserveStartEnd"
            minTickGap={16}
            tickFormatter={(utc: number) => formatHour(utc, timeZone)}
            tickLine={false}
            axisLine={{ stroke: 'var(--color-line)' }}
            tick={tick}
            label={{ value: 'Time', position: 'insideBottom', offset: -14, ...tick }}
          />
          <YAxis
            width={52}
            tickLine={false}
            axisLine={false}
            tick={tick}
            label={{ value: 'Count', angle: -90, position: 'insideLeft', ...tick }}
          />
          <Tooltip
            labelFormatter={(utc) => formatTime(Number(utc), timeZone)}
            formatter={(value) => Math.round(Number(value))}
          />
          {series.map(({ key, name, color }) => (
            <Area
              key={key}
              dataKey={key}
              name={name}
              stroke={color}
              strokeWidth={2}
              fill={`url(#fill-${key})`}
              isAnimationActive={false}
            />
          ))}
          {liveAt && (
            <ReferenceLine
              x={liveAt}
              stroke="var(--color-down)"
              strokeDasharray="4 4"
              label={<LiveBadge />}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </figure>
  )
}
