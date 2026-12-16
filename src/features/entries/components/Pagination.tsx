import { ChevronLeft, ChevronRight } from 'lucide-react'
import { pageItems } from '@/features/entries/pagination'

type Props = { page: number; totalPages: number; onChange: (page: number) => void }

const buttonClass = 'grid h-9 min-w-9 place-content-center px-1 text-sm disabled:opacity-30'

export function Pagination({ page, totalPages, onChange }: Props) {
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={buttonClass}
      >
        <ChevronLeft className="size-4" />
      </button>
      {pageItems(page, totalPages).map((item, index) =>
        item === 'gap' ? (
          <span
            key={`gap-${index}`}
            className="grid size-8 place-content-center rounded-md border border-ink/60 text-sm"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onChange(item)}
            className={`${buttonClass} border-b-2 ${item === page ? 'border-brand font-semibold' : 'border-transparent'}`}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className={buttonClass}
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  )
}
