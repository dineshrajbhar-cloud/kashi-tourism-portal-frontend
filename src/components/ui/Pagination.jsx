import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'

/** Builds [1, '...', 4, 5, 6, '...', 12] style lists. `page` is 1-based. */
function pageItems(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const items = new Set([1, total, page - 1, page, page + 1])
  const sorted = [...items].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b)
  const result = []
  sorted.forEach((n, index) => {
    if (index > 0 && n - sorted[index - 1] > 1) result.push('gap')
    result.push(n)
  })
  return result
}

export default function Pagination({ page, totalPages, onChange, className }) {
  if (totalPages <= 1) return null
  const items = pageItems(page, totalPages)

  const buttonClass =
    'flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition'

  return (
    <nav aria-label="Pagination" className={cn('flex flex-wrap items-center justify-center gap-2', className)}>
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className={cn(buttonClass, 'text-night-700 hover:bg-night-50 disabled:cursor-not-allowed disabled:opacity-40')}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {items.map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-muted" aria-hidden="true">
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={cn(
              buttonClass,
              item === page ? 'bg-night-800 text-sand-50' : 'text-night-700 hover:bg-night-50',
            )}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
        className={cn(buttonClass, 'text-night-700 hover:bg-night-50 disabled:cursor-not-allowed disabled:opacity-40')}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
