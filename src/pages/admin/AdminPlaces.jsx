import { useEffect, useState } from 'react'
import { ExternalLink, MapPin, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import PlaceFormModal from '@/components/admin/PlaceFormModal'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import Pagination from '@/components/ui/Pagination'
import { TableSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { useDebounce } from '@/hooks/useDebounce'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { placeService } from '@/services/placeService'
import { getErrorMessage } from '@/utils/errors'
import { formatDate } from '@/utils/format'
import { PLACE_TYPES, placeTypeLabel } from '@/utils/placeTypes'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

export default function AdminPlaces() {
  usePageTitle('Manage destinations')
  const toast = useToast()
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)
  const [type, setType] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null) // null = closed, {} = new place, place = edit
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)

  useEffect(() => setPage(1), [debouncedSearch, type])

  const { data, loading, error, reload } = useApi(
    () =>
      placeService.list({
        type: type || undefined,
        name: debouncedSearch.trim() || undefined,
        page: page - 1,
        size: PAGE_SIZE,
        sort: 'name,asc',
      }),
    [type, debouncedSearch, page],
  )

  const places = data?.content ?? []

  const confirmDelete = async () => {
    setDeleteBusy(true)
    try {
      await placeService.remove(deleting.id)
      toast.success(`"${deleting.name}" was deleted.`)
      setDeleting(null)
      // Going back a page if the last item of the final page was removed
      if (places.length === 1 && page > 1) setPage(page - 1)
      else reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this place.'))
    } finally {
      setDeleteBusy(false)
    }
  }

  const actionButton = 'rounded-full p-2 text-night-600 transition hover:bg-night-50 hover:text-night-900'

  return (
    <>
      <AdminPageHeader
        title="Destinations"
        description="Create, edit and delete the ghats and temples shown on the public site."
        action={
          <Button onClick={() => setEditing({})}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add place
          </Button>
        }
      />

      <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-sand-200 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="admin-place-search" className="sr-only">Search places by name</label>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="admin-place-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name"
            className="block w-full rounded-full border border-sand-300 bg-sand-50 py-2.5 pr-4 pl-11 text-sm focus:border-saffron-500 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none"
          />
        </div>
        <div role="group" aria-label="Filter by type" className="flex gap-2">
          {[{ value: '', label: 'All' }, ...PLACE_TYPES.map((t) => ({ value: t.value, label: t.plural }))].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={type === option.value}
              onClick={() => setType(option.value)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                type === option.value ? 'bg-night-800 text-sand-50' : 'bg-sand-100 text-night-700 hover:bg-sand-200',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      ) : loading && !data ? (
        <TableSkeleton />
      ) : places.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title={search || type ? 'No places match' : 'No places yet'}
          message={search || type ? 'Try a different search or filter.' : 'Add the first ghat or temple to show it on the site.'}
          action={!search && !type && <Button onClick={() => setEditing({})}>Add place</Button>}
        />
      ) : (
        <div className={cn('overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-200 transition-opacity', loading && 'opacity-60')}>
          <table className="hidden w-full text-left text-sm md:table">
            <thead className="bg-sand-100 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              <tr>
                <th scope="col" className="px-6 py-4">Name</th>
                <th scope="col" className="px-6 py-4">Type</th>
                <th scope="col" className="px-6 py-4">Photo</th>
                <th scope="col" className="px-6 py-4">Updated</th>
                <th scope="col" className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {places.map((place) => (
                <tr key={place.id} className="hover:bg-sand-50">
                  <td className="max-w-xs px-6 py-4">
                    <p className="truncate font-semibold text-night-900">{place.name}</p>
                    <p className="truncate text-xs text-muted">{place.shortDescription}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge tone={place.type === 'TEMPLE' ? 'saffron' : 'ganga'}>{placeTypeLabel(place.type)}</Badge>
                  </td>
                  <td className="px-6 py-4 text-muted">{place.imageUrl ? 'Added' : 'Illustration'}</td>
                  <td className="px-6 py-4 text-muted">{formatDate(place.updatedAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-1">
                      <Link to={`/destinations/${place.id}`} className={actionButton} aria-label={`View ${place.name} on the site`}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <button type="button" onClick={() => setEditing(place)} className={actionButton} aria-label={`Edit ${place.name}`}>
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={() => setDeleting(place)} className={cn(actionButton, 'hover:bg-sindoor-50 hover:text-sindoor-600')} aria-label={`Delete ${place.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="divide-y divide-sand-200 md:hidden">
            {places.map((place) => (
              <li key={place.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-night-900">{place.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">{place.shortDescription}</p>
                  </div>
                  <Badge tone={place.type === 'TEMPLE' ? 'saffron' : 'ganga'}>{placeTypeLabel(place.type)}</Badge>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setEditing(place)} aria-label={`Edit ${place.name}`}>
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                  </Button>
                  <Button size="sm" variant="ghost" className="text-sindoor-600" onClick={() => setDeleting(place)} aria-label={`Delete ${place.name}`}>
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {data && <Pagination className="mt-8" page={page} totalPages={data.totalPages} onChange={setPage} />}

      <PlaceFormModal
        open={editing !== null}
        place={editing && editing.id ? editing : null}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null)
          reload()
        }}
      />

      <ConfirmDialog
        open={deleting !== null}
        title="Delete this place?"
        message={deleting ? `"${deleting.name}" will be removed from the site. This cannot be undone.` : ''}
        confirmLabel="Delete place"
        loading={deleteBusy}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </>
  )
}
