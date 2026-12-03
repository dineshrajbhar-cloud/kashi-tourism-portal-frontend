import { Search, X } from 'lucide-react'
import { PLACE_TYPES } from '@/utils/placeTypes'
import { cn } from '@/utils/cn'

export const SORT_OPTIONS = [
  { value: 'name,asc', label: 'Name (A to Z)' },
  { value: 'name,desc', label: 'Name (Z to A)' },
  { value: 'createdAt,desc', label: 'Recently added' },
]

export default function SearchFilters({ search, onSearchChange, type, onTypeChange, sort, onSortChange, onReset, canReset }) {
  const typeOptions = [{ value: '', label: 'All places' }, ...PLACE_TYPES.map((t) => ({ value: t.value, label: t.plural }))]

  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-sand-200 sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="destination-search" className="sr-only">
            Search destinations by name
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="destination-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search ghats and temples by name"
            className="block w-full rounded-full border border-sand-300 bg-sand-50 py-3 pr-4 pl-11 text-sm text-ink placeholder:text-muted/70 hover:border-sand-400 focus:border-saffron-500 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none"
          />
        </div>

        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
          {typeOptions.map((option) => (
            <button
              key={option.value || 'all'}
              type="button"
              onClick={() => onTypeChange(option.value)}
              aria-pressed={type === option.value}
              className={cn(
                'rounded-full px-4 py-2.5 text-sm font-semibold transition',
                type === option.value
                  ? 'bg-night-800 text-sand-50'
                  : 'bg-sand-100 text-night-700 hover:bg-sand-200',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="destination-sort" className="sr-only">
            Sort destinations
          </label>
          <select
            id="destination-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="rounded-full border border-sand-300 bg-sand-50 px-4 py-2.5 text-sm font-medium text-night-800 hover:border-sand-400 focus:border-saffron-500 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {canReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full px-3 py-2.5 text-sm font-semibold text-saffron-700 hover:bg-saffron-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
