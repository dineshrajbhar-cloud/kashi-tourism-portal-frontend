import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PlaceImage from '@/components/PlaceImage'
import { placeTypeLabel } from '@/utils/placeTypes'

export default function PlaceCard({ place }) {
  return (
    <Link
      to={`/destinations/${place.id}`}
      className="
        group flex h-full flex-col overflow-hidden
        rounded-3xl bg-white dark:bg-night-900
        shadow-soft
        ring-1 ring-sand-200 dark:ring-night-700
        transition duration-300
        hover:-translate-y-1 hover:shadow-lift
      "
    >
      <div className="relative aspect-[4/3]">
        <PlaceImage
          place={place}
          className="h-full w-full"
          imgClassName="transition duration-700 group-hover:scale-105"
        />

        <Badge tone="glass" className="absolute top-4 left-4">
          {placeTypeLabel(place.type)}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl leading-snug font-semibold text-night-900 dark:text-white">
          {place.name}
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted dark:text-night-200">
          {place.shortDescription}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700 dark:text-saffron-300">
          Explore

          <ArrowUpRight
            className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  )
}

// import { Link } from 'react-router-dom'
// import { ArrowUpRight } from 'lucide-react'
// import Badge from '@/components/ui/Badge'
// import PlaceImage from '@/components/PlaceImage'
// import { placeTypeLabel } from '@/utils/placeTypes'

// export default function PlaceCard({ place }) {
//   return (
//     <Link
//       to={`/destinations/${place.id}`}
//       className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
//     >
//       <div className="relative aspect-[4/3]">
//         <PlaceImage
//           place={place}
//           className="h-full w-full"
//           imgClassName="transition duration-700 group-hover:scale-105"
//         />
//         <Badge tone="glass" className="absolute top-4 left-4">
//           {placeTypeLabel(place.type)}
//         </Badge>
//       </div>
//       <div className="flex flex-1 flex-col p-5 sm:p-6">
//         <h3 className="text-xl leading-snug font-semibold text-night-900">{place.name}</h3>
//         <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{place.shortDescription}</p>
//         <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700">
//           Explore
//           <ArrowUpRight
//             className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             aria-hidden="true"
//           />
//         </span>
//       </div>
//     </Link>
//   )
// }
