import { useMemo } from 'react'
import CallToAction from '@/components/home/CallToAction'
import CulturalHighlights from '@/components/home/CulturalHighlights'
import DayInKashi from '@/components/home/DayInKashi'
import GalleryPreview from '@/components/home/GalleryPreview'
import HeroSection from '@/components/home/HeroSection'
import PopularDestinations from '@/components/home/PopularDestinations'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { galleryService } from '@/services/galleryService'
import { placeService } from '@/services/placeService'
import { getErrorMessage } from '@/utils/errors'

export default function Home() {
  usePageTitle()

  const ghats = useApi(() => placeService.list({ type: 'GHAT', size: 3, sort: 'name,asc' }), [])
  const temples = useApi(() => placeService.list({ type: 'TEMPLE', size: 3, sort: 'name,asc' }), [])
  const gallery = useApi(() => galleryService.list({ size: 6 }), [])

  // Alternate ghats and temples so the grid mixes both
  const places = useMemo(() => {
    if (!ghats.data && !temples.data) return null
    const a = ghats.data?.content ?? []
    const b = temples.data?.content ?? []
    const mixed = []
    for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
      if (a[i]) mixed.push(a[i])
      if (b[i]) mixed.push(b[i])
    }
    return mixed
  }, [ghats.data, temples.data])

  const stats = ghats.data && temples.data ? { ghats: ghats.data.totalElements, temples: temples.data.totalElements } : null
  const placesError = ghats.error && temples.error ? getErrorMessage(ghats.error) : null

  return (
    <>
      <HeroSection stats={stats} />
      <PopularDestinations
        places={places}
        loading={ghats.loading || temples.loading}
        error={placesError}
        onRetry={() => {
          ghats.reload()
          temples.reload()
        }}
      />
      <CulturalHighlights />
      <DayInKashi />
      <GalleryPreview images={gallery.data?.content} loading={gallery.loading && !gallery.error} />
      <div className="py-20 sm:py-28">
        <CallToAction />
      </div>
    </>
  )
}
