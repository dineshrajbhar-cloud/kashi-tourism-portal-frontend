import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import PlaceCard from '@/components/PlaceCard'
import Reveal from '@/components/Reveal'
import SearchFilters, { SORT_OPTIONS } from '@/components/SearchFilters'
import Button from '@/components/ui/Button'
import Pagination from '@/components/ui/Pagination'
import { PlaceCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { useDebounce } from '@/hooks/useDebounce'
import { usePageTitle } from '@/hooks/usePageTitle'
import { placeService } from '@/services/placeService'
import { getErrorMessage } from '@/utils/errors'
import { PLACE_TYPES } from '@/utils/placeTypes'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 9
const DEFAULT_SORT = SORT_OPTIONS[0].value

export default function Destinations() {
  usePageTitle('Destinations')
  const [params, setParams] = useSearchParams()

  // The URL is the source of truth, so filtered views can be shared and the back button works.
  const type = PLACE_TYPES.some((item) => item.value === params.get('type')) ? params.get('type') : ''
  const sort = SORT_OPTIONS.some((item) => item.value === params.get('sort')) ? params.get('sort') : DEFAULT_SORT
  const page = Math.max(1, Number(params.get('page')) || 1)
  const query = params.get('q') ?? ''

  const updateParams = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next)
  }

  // Search box text is debounced before it reaches the URL and the API.
  const [search, setSearch] = useState(query)
  const debouncedSearch = useDebounce(search, 400)
  const pushedQuery = useRef(query)

  useEffect(() => {
    const trimmed = debouncedSearch.trim()
    if (trimmed === pushedQuery.current) return
    pushedQuery.current = trimmed
    updateParams({ q: trimmed, page: '' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  // Keep the box in step when the URL changes from outside (back button, links)
  useEffect(() => {
    if (query !== pushedQuery.current) {
      pushedQuery.current = query
      setSearch(query)
    }
  }, [query])

  const { data, loading, error, reload } = useApi(
    () =>
      placeService.list({
        type: type || undefined,
        name: query || undefined,
        page: page - 1,
        size: PAGE_SIZE,
        sort,
      }),
    [type, query, page, sort],
  )

  const totalPages = data?.totalPages ?? 0
  useEffect(() => {
    if (data && totalPages > 0 && page > totalPages) updateParams({ page: '' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, totalPages, page])

  const hasFilters = Boolean(type || query || sort !== DEFAULT_SORT)
  const resetFilters = () => {
    pushedQuery.current = ''
    setSearch('')
    setParams(new URLSearchParams())
  }

  const places = data?.content ?? []
  const firstOnPage = (page - 1) * PAGE_SIZE + 1

  return (
    <>
      <PageHeader
        eyebrow="Destinations"
        title="Ghats and temples of Varanasi"
        description="Search the riverfront and the old city, filter by type, and open any place for its story and visitor tips."
      />
      
      {/* Changing Here */}
      <Container className="relative z-10 py-12 sm:py-16">
        <div className="relative -mt-24 sm:-mt-28">
          <SearchFilters
            search={search}
            onSearchChange={setSearch}
            type={type}
            onTypeChange={(value) => updateParams({ type: value, page: '' })}
            sort={sort}
            onSortChange={(value) => updateParams({ sort: value === DEFAULT_SORT ? '' : value, page: '' })}
            onReset={resetFilters}
            canReset={hasFilters || search !== ''}
          />
        </div>

        <div className="mt-8" aria-live="polite">
          {data && !error && (
            <p className="text-sm text-muted">
              {data.totalElements === 0
                ? 'No places found'
                : `Showing ${firstOnPage}-${firstOnPage + places.length - 1} of ${data.totalElements} place${data.totalElements === 1 ? '' : 's'}`}
            </p>
          )}
        </div>

        <div className="mt-6">
          {error ? (
            <ErrorState message={getErrorMessage(error)} onRetry={reload} />
          ) : loading && !data ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: PAGE_SIZE }, (_, i) => (
                <PlaceCardSkeleton key={i} />
              ))}
            </div>
          ) : places.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No places match your search"
              message="Try a different name, or clear the filters to see every ghat and temple."
              action={
                <Button variant="dark" onClick={resetFilters}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className={cn('grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3', loading && 'opacity-60')}>
              {places.map((place, index) => (
                <Reveal key={place.id} delay={(index % 3) * 70}>
                  <PlaceCard place={place} />
                </Reveal>
              ))}
            </div>
          )}
        </div>

        {data && (
          <Pagination
            className="mt-12"
            page={page}
            totalPages={totalPages}
            onChange={(next) => {
              updateParams({ page: next > 1 ? String(next) : '' })
              window.scrollTo({ top: 360, behavior: 'smooth' })
            }}
          />
        )}
      </Container>
    </>
  )
}

