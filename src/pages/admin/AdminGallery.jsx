import { useState } from 'react'
import { ImageOff, Pencil, Plus, Trash2 } from 'lucide-react'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import GalleryFormModal from '@/components/admin/GalleryFormModal'
import Button from '@/components/ui/Button'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import Pagination from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { galleryService } from '@/services/galleryService'
import { getErrorMessage } from '@/utils/errors'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 12

function AdminImageCard({ image, onEdit, onDelete }) {
  const [failed, setFailed] = useState(false)
  return (
    <li className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-200">
      <div className="aspect-[4/3] bg-sand-200">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs">Image could not be loaded</span>
          </div>
        ) : (
          // <img src={image.imageUrl} alt={image.title} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
          <img
              src={
                image.imageUrl.startsWith('http')
                  ? image.imageUrl
                  : `http://localhost:8080${image.imageUrl}`
              }
              alt={image.title}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
        )}
      </div>
      <div className="p-5">
        <p className="truncate font-semibold text-night-900">{image.title}</p>
        <p className="mt-1 line-clamp-2 min-h-8 text-xs text-muted">{image.caption || 'No caption'}</p>
        <div className="mt-4 flex gap-2">
          <Button size="sm" variant="outline" onClick={onEdit} aria-label={`Edit ${image.title}`}>
            <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
          </Button>
          <Button size="sm" variant="ghost" className="text-sindoor-600" onClick={onDelete} aria-label={`Delete ${image.title}`}>
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </Button>
        </div>
      </div>
    </li>
  )
}

export default function AdminGallery() {
  usePageTitle('Manage gallery')
  const toast = useToast()
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)

  const { data, loading, error, reload } = useApi(
    () => galleryService.list({ page: page - 1, size: PAGE_SIZE, sort: 'createdAt,desc' }),
    [page],
  )
  const images = data?.content ?? []

  const confirmDelete = async () => {
    setDeleteBusy(true)
    try {
      await galleryService.remove(deleting.id)
      toast.success('Image deleted.')
      setDeleting(null)
      if (images.length === 1 && page > 1) setPage(page - 1)
      else reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this image.'))
    } finally {
      setDeleteBusy(false)
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Manage gallery images by using an image URL or uploading a file from your device."
        action={
          <Button onClick={() => setEditing({})}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add image
          </Button>
        }
      />

      {error ? (
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      ) : loading && !data ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-72 rounded-3xl" />)}
        </div>
      ) : images.length === 0 ? (
        <EmptyState
          icon={ImageOff}
          title="The gallery is empty"
          message="Add your first gallery image using a URL or by uploading a file from your device."
          action={<Button onClick={() => setEditing({})}>Add image</Button>}
        />
      ) : (
        <ul className={cn('grid gap-5 transition-opacity sm:grid-cols-2 xl:grid-cols-3', loading && 'opacity-60')}>
          {images.map((image) => (
            <AdminImageCard key={image.id} image={image} onEdit={() => setEditing(image)} onDelete={() => setDeleting(image)} />
          ))}
        </ul>
      )}

      {data && <Pagination className="mt-8" page={page} totalPages={data.totalPages} onChange={setPage} />}

      <GalleryFormModal
        open={editing !== null}
        image={editing && editing.id ? editing : null}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null)
          reload()
        }}
      />
      <ConfirmDialog
        open={deleting !== null}
        title="Delete this image?"
        message={deleting ? `"${deleting.title}" will be removed from the gallery. This cannot be undone.` : ''}
        confirmLabel="Delete image"
        loading={deleteBusy}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </>
  )
}
