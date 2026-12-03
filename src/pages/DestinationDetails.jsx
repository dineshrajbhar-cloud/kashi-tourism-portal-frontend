import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen, Info, Link2, MapPin, Navigation } from 'lucide-react'
import Container from '@/components/Container'
import PlaceCard from '@/components/PlaceCard'
import PlaceImage from '@/components/PlaceImage'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { placeService } from '@/services/placeService'
import { getErrorMessage, getStatus } from '@/utils/errors'
import { formatDate, safeExternalUrl, toParagraphs } from '@/utils/format'
import { placeTypeLabel } from '@/utils/placeTypes'
import NotFound from '@/pages/NotFound'
import BookingCheckout from '@/components/booking/BookingCheckout'

// General guidance by kind of place. It is not data about this particular place.
const VISITOR_TIPS = {
  GHAT: [
    'Sunrise brings soft light and a calmer riverbank; dusk is when the evening aarti takes place at the main ghats.',
    'Boat rides are common. Agree on the price and duration before you step in.',
    'Steps can be uneven and slippery near the water, so wear shoes with a good grip.',
    'Ask before photographing people, and do not photograph cremations.',
  ],
  TEMPLE: [
    'Dress modestly, with shoulders and knees covered, and expect to remove your footwear.',
    'Check darshan timings and entry rules before you go. They can change on festival days.',
    'Phones, cameras and bags are sometimes not allowed inside, so plan where to leave them.',
    'Early morning is usually the quietest time to visit.',
  ],
}

function DetailsSkeleton() {
  return (
    <div aria-hidden="true">
      <Skeleton className="h-[58vh] min-h-[420px] w-full rounded-none" />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-4">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-64 w-full rounded-3xl" />
      </Container>
    </div>
  )
}

export default function DestinationDetails() {
  const { id } = useParams()
  const toast = useToast()
  const { data: place, loading, error, reload } = useApi(() => placeService.get(id), [id])
  usePageTitle(place?.name)

  const type = place?.type
  const related = useApi(
    () => (type ? placeService.list({ type, size: 4, sort: 'name,asc' }) : Promise.resolve(null)),
    [type],
  )

  if (loading && !place) return <DetailsSkeleton />

  if (error) {
    // A bad or unknown id is reported by the backend as 404 (or 400 for a non-numeric id)
    if ([400, 404].includes(getStatus(error))) return <NotFound title="Place not found" message="That destination does not exist or has been removed." />
    return (
      <Container className="py-40">
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      </Container>
    )
  }

  const paragraphs = toParagraphs(place.description)
  const sourceUrl = safeExternalUrl(place.sourceUrl)
  const hasCoordinates = place.latitude != null && place.longitude != null
  const mapUrl = hasCoordinates
    ? `https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=17/${place.latitude}/${place.longitude}`
    : null
  const others = (related.data?.content ?? []).filter((item) => item.id !== place.id).slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to your clipboard.')
    } catch {
      toast.error('Could not copy the link. You can copy it from the address bar.')
    }
  }

  return (
    <>
      <section className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-night-950 sm:h-[62vh]">
        <PlaceImage place={place} className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night-950 via-night-950/45 to-night-950/30" />
        <Container className="pt-32 pb-12 sm:pb-16">
          <Link
            to="/destinations"
            className="inline-flex animate-fade-up items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All destinations
          </Link>
          <div className="mt-5 animate-fade-up [animation-delay:80ms]">
            <Badge tone="glass">{placeTypeLabel(place.type)}</Badge>
          </div>
          <h1 className="mt-4 max-w-3xl animate-fade-up text-4xl leading-tight font-semibold text-balance text-white [animation-delay:140ms] sm:text-6xl">
            {place.name}
          </h1>
          <p className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-night-50 [animation-delay:220ms] sm:text-lg">
            {place.shortDescription}
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-semibold text-night-900">
            <BookOpen className="h-6 w-6 text-saffron-600" aria-hidden="true" />
            About this place
          </h2>
          <div className="mt-6 space-y-5 text-base leading-[1.8] text-night-800">
            {paragraphs.length > 0 ? (
              paragraphs.map((text, index) => <p key={index}>{text}</p>)
            ) : (
              <p>{place.shortDescription}</p>
            )}
          </div>

          <div className="mt-12 rounded-3xl bg-saffron-50 p-7 ring-1 ring-saffron-200 sm:p-8">
            <h2 className="flex items-center gap-3 text-xl font-semibold text-night-900">
              <Info className="h-5 w-5 text-saffron-700" aria-hidden="true" />
              Good to know before you go
            </h2>
            <p className="mt-1 text-xs text-muted">General advice for {place.type === 'TEMPLE' ? 'temples' : 'ghats'} in Varanasi.</p>
            <ul className="mt-5 space-y-3">
              {(VISITOR_TIPS[place.type] ?? VISITOR_TIPS.GHAT).map((tip) => (
                <li key={tip} className="flex gap-3 text-sm leading-relaxed text-night-800">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-600" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">

          {/* Booking Configuration */}
            {place.bookingAvailable && (
              <div className="mb-6 space-y-5 rounded-3xl bg-white p-7 shadow-soft ring-1 ring-sand-200">

                    <div>
                        <Badge tone="glass">
                            {place.bookingType === 'FREE' ? 'Free Tour' : 'Paid Tour'}
                        </Badge>

                        <h2 className="mt-3 text-xl font-semibold text-night-900">
                            Book this destination
                        </h2>

                        <p className="mt-2 text-sm text-muted">
                            Plan your visit to {place.name}.
                        </p>
                    </div>

                    <BookingCheckout place={place} />

                </div>
            )}

          <div className="space-y-6 rounded-3xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-saffron-700 uppercase">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Location
              </h2>
              {hasCoordinates ? (
                <>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-muted">Latitude</dt>
                      <dd className="font-semibold text-night-900">{Number(place.latitude).toFixed(5)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Longitude</dt>
                      <dd className="font-semibold text-night-900">{Number(place.longitude).toFixed(5)}</dd>
                    </div>
                  </dl>
                  <Button href={mapUrl} target="_blank" rel="noopener noreferrer" variant="dark" size="sm" className="mt-4 w-full">
                    <Navigation className="h-4 w-4" aria-hidden="true" /> Open on map
                  </Button>
                </>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Map coordinates have not been added for this place yet. It lies in Varanasi, Uttar Pradesh.
                </p>
              )}
            </div>

            {sourceUrl && (
              <div className="border-t border-sand-200 pt-6">
                <h2 className="text-sm font-bold tracking-[0.16em] text-saffron-700 uppercase">Learn more</h2>
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-night-800 underline decoration-saffron-400 decoration-2 underline-offset-4 hover:text-saffron-700"
                >
                  Read the source <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="border-t border-sand-200 pt-6">
              <Button variant="outline" size="sm" className="w-full" onClick={copyLink}>
                <Link2 className="h-4 w-4" aria-hidden="true" /> Copy link to share
              </Button>
              {place.updatedAt && <p className="mt-4 text-center text-xs text-muted">Last updated {formatDate(place.updatedAt)}</p>}
            </div>
          </div>
        </aside>
      </Container>

      {others.length > 0 && (
        <section className="bg-sand-100 py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Keep exploring" title={`More ${place.type === 'TEMPLE' ? 'temples' : 'ghats'} to visit`} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item, index) => (
                <Reveal key={item.id} delay={index * 90}>
                  <PlaceCard place={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
