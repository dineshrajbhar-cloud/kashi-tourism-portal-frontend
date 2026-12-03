import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ImageOff } from 'lucide-react'
import Container from '@/components/Container'
import Lightbox from '@/components/Lightbox'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/ui/Button'
import Pagination from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { useAuth } from '@/hooks/useAuth'
import { usePageTitle } from '@/hooks/usePageTitle'
import { galleryService } from '@/services/galleryService'
import { getErrorMessage } from '@/utils/errors'

const PAGE_SIZE = 12

function GalleryTile({ image, onOpen, onBroken }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${image.title}`}
      className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-sand-200 text-left shadow-soft"
    >
      <img
        src={
          image.imageUrl.startsWith('http')
            ? image.imageUrl
            : `http://localhost:8080${image.imageUrl}`
        }
        alt={image.title}
        loading="lazy"
        onError={onBroken}
        className="w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-night-950/85 to-transparent p-5 pt-16 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="block text-sm font-semibold text-white">{image.title}</span>
        {image.caption && <span className="mt-0.5 block text-xs text-night-100">{image.caption}</span>}
      </span>
    </button>
  )
}

export default function Gallery() {
  usePageTitle('Gallery')
  const { isAdmin } = useAuth()
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Number(params.get('page')) || 1)
  const [broken, setBroken] = useState(() => new Set())
  const [openIndex, setOpenIndex] = useState(null)

  const { data, loading, error, reload } = useApi(
    () => galleryService.list({ page: page - 1, size: PAGE_SIZE, sort: 'createdAt,desc' }),
    [page],
  )

  // Images whose URL fails to load are dropped so the grid never shows broken pictures
  const images = (data?.content ?? []).filter((image) => !broken.has(image.id))

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Kashi through the lens"
        description="Ghats at first light, lamps on the river and the details of an ancient city."
      />
      <Container className="py-14 sm:py-20">
        {error ? (
          <ErrorState message={getErrorMessage(error)} onRetry={reload} />
        ) : loading && !data ? (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-hidden="true">
            {[260, 340, 300, 380, 280, 320].map((height, i) => (
              <Skeleton key={i} className="mb-4 w-full rounded-3xl" style={{ height }} />
            ))}
          </div>
        ) : images.length === 0 ? (
          <EmptyState
            icon={ImageOff}
            title="The gallery is being curated"
            message="No photographs have been added yet. Please check back soon."
            action={
              isAdmin ? (
                <Button to="/admin/gallery" variant="dark">
                  Add images
                </Button>
              ) : (
                <Button to="/destinations" variant="dark">
                  Explore destinations
                </Button>
              )
            }
          />
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <GalleryTile
                key={image.id}
                image={image}
                onOpen={() => setOpenIndex(index)}
                onBroken={() => setBroken((current) => new Set(current).add(image.id))}
              />
            ))}
          </div>
        )}

        {data && (
          <Pagination
            className="mt-10"
            page={page}
            totalPages={data.totalPages}
            onChange={(next) => setParams(next > 1 ? { page: String(next) } : {})}
          />
        )}
      </Container>

      <Lightbox images={images} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  )
}
