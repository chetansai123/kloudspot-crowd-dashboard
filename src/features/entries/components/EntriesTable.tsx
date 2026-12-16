import { formatDwellShort, initials } from '@/lib/format'
import { formatTime } from '@/lib/time'
import type { EntryExitRecord } from '@/types/api'

const columns = ['Name', 'Sex', 'Entry', 'Exit', 'Dwell Time']

type Props = { records: EntryExitRecord[]; timeZone: string }

export function EntriesTable({ records, timeZone }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white">
      <table className="w-full min-w-xl table-fixed text-left text-sm">
        <thead className="bg-[#e8e8e8]">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-6 py-5 leading-[14px] font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line text-[#696974] tabular-nums">
          {records.map((record) => (
            <tr key={`${record.personId}-${record.entryUtc}`}>
              <td className="truncate px-6 py-3">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="grid size-[25px] shrink-0 place-content-center rounded-full bg-brand-tint text-[10px] font-semibold text-brand-dark"
                  >
                    {initials(record.personName)}
                  </span>
                  {record.personName}
                </span>
              </td>
              <td className="truncate px-6 py-3 capitalize">{record.gender}</td>
              <td className="truncate px-6 py-3">{formatTime(record.entryUtc, timeZone)}</td>
              <td className="truncate px-6 py-3">
                {record.exitUtc === null ? '--' : formatTime(record.exitUtc, timeZone)}
              </td>
              <td className="truncate px-6 py-3">{formatDwellShort(record.dwellMinutes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
