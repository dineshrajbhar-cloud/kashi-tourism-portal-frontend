import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import Container from '@/components/Container'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'

function PreviewTile({ image, className }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <Reveal className={className}>
      <figure className="group relative h-full overflow-hidden rounded-3xl bg-sand-200">
        <img
          src={image.imageUrl}
          alt={image.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night-950/80 to-transparent p-5 pt-14 text-sm font-semibold text-white">
          {image.title}
        </figcaption>
      </figure>
    </Reveal>
  )
}

/** Hidden when the gallery has no images, so the home page never shows an empty section. */
export default function GalleryPreview({ images, loading }) {
  if (!loading && (!images || images.length === 0)) return null

  const layout = ['sm:col-span-2 sm:row-span-2', '', '', 'sm:col-span-2', '', '']

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Gallery" title="Moments from the riverfront" />
          <Button to="/gallery" variant="outline" className="self-start sm:self-auto">
            Open the gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-12 grid auto-rows-[200px] gap-4 sm:grid-cols-4">
          {loading && !images
            ? Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className={`rounded-3xl ${layout[i]}`} />)
            : images.slice(0, 6).map((image, index) => (
                <PreviewTile key={image.id} image={image} className={layout[index]} />
              ))}
        </div>
      </Container>
    </section>
  )
}
