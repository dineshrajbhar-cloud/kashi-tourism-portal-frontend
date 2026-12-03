import { ArrowRight, Landmark } from 'lucide-react'
import Button from '@/components/ui/Button'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { PlaceCardSkeleton } from '@/components/ui/Skeleton'
import Container from '@/components/Container'
import PlaceCard from '@/components/PlaceCard'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'

export default function PopularDestinations({ places, loading, error, onRetry }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured destinations"
            title="Begin with the ghats and temples that define Kashi"
            description="A first look at the riverfront and the shrines behind it. Open any card for the full story."
          />
          <Button to="/destinations" variant="outline" className="self-start sm:self-auto">
            View all destinations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12">
          {loading && !places ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <PlaceCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={onRetry} />
          ) : places.length === 0 ? (
            <EmptyState
              icon={Landmark}
              title="No destinations yet"
              message="Places will appear here as soon as they are added to the portal."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((place, index) => (
                <Reveal key={place.id} delay={(index % 3) * 90}>
                  <PlaceCard place={place} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
