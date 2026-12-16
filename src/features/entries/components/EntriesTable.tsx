import { formatDwellShort, initials } from '@/lib/format'
import { formatTime } from '@/lib/time'
import type { EntryExitRecord } from '@/types/api'

const columns = ['Name', 'Sex', 'Entry', 'Exit', 'Dwell Time']

const cell = 'truncate px-4 py-3 sm:px-6'

type Props = { records: EntryExitRecord[]; timeZone: string }

export function EntriesTable({ records, timeZone }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white">
      <table className="w-full min-w-xl xl:table-fixed text-left text-sm">
        <thead className="bg-table-head">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-5 leading-3.5 whitespace-nowrap sm:px-6 font-semibold"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line text-table-text tabular-nums">
          {records.map((record) => (
            <tr key={`${record.personId}-${record.entryUtc}`}>
              <td className={cell}>
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="grid size-6.25 shrink-0 place-content-center rounded-full bg-brand-tint text-[10px] font-semibold text-brand-dark"
                  >
                    {initials(record.personName)}
                  </span>
                  {record.personName}
                </span>
              </td>
              <td className={`${cell} capitalize`}>{record.gender}</td>
              <td className={cell}>{formatTime(record.entryUtc, timeZone)}</td>
              <td className={cell}>
                {record.exitUtc === null ? (
                  <span title="Still inside">
                    --<span className="sr-only">Still inside</span>
                  </span>
                ) : (
                  formatTime(record.exitUtc, timeZone)
                )}
              </td>
              <td className={cell}>{formatDwellShort(record.dwellMinutes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
