import { useState } from 'react'
// import PlaceArt from '@/components/art/PlaceArt'
import PlaceArt from '@/components/art/PlaceArt'
import { cn } from '@/utils/cn'

/** Shows the place's photo, or generated artwork when it has none or the photo fails to load. */
export default function PlaceImage({ place, className, imgClassName }) {
  const [failedUrl, setFailedUrl] = useState(null)
  const showPhoto = place.imageUrl && failedUrl !== place.imageUrl

  return (
    <div className={cn('relative overflow-hidden bg-sand-200', className)}>
      {showPhoto ? (
        <img
          src={place.imageUrl}
          alt={place.name}
          loading="lazy"
          onError={() => setFailedUrl(place.imageUrl)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <PlaceArt
          type={place.type}
          seed={place.id}
          label={place.name}
          className={cn('h-full w-full', imgClassName)}
        />
      )}
    </div>
  )
}
