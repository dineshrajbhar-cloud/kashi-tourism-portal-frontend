import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useApi } from '@/hooks/useApi'
import { placeService } from '@/services/placeService'
import { Link } from 'react-router-dom'

const ASSI_GHAT = [25.2886477, 83.0067616]

// Ghat Marker
const ghatIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 20px;
      height: 20px;
      background: #ea8512;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.35);
    "></div>
  `,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

// Temple Marker
const templeIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 20px;
      height: 20px;
      background: #2563eb;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.35);
    "></div>
  `,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

export default function MapPage() {
  usePageTitle('Explore Kashi Map')

  const [selectedCategory, setSelectedCategory] = useState('ALL')

  const { data, loading, error } = useApi(
    () =>
      placeService.list({
        page: 0,
        size: 50,
        sort: 'name,asc',
      }),
    [],
  )

  // Valid locations
  const places = useMemo(
    () =>
      (data?.content ?? []).filter((place) => {
        const lat = Number(place.latitude)
        const lng = Number(place.longitude)

        return (
          place.latitude != null &&
          place.longitude != null &&
          Number.isFinite(lat) &&
          Number.isFinite(lng) &&
          lat >= -90 &&
          lat <= 90 &&
          lng >= -180 &&
          lng <= 180
        )
      }),
    [data],
  )

  // Category filtering
  const filteredPlaces = useMemo(() => {
    if (selectedCategory === 'ALL') {
      return places
    }

    return places.filter((place) =>
      place.type?.toUpperCase().includes(selectedCategory),
    )
  }, [places, selectedCategory])

  // Select marker according to place type
  const getPlaceIcon = (type) => {
    const normalizedType = type?.toUpperCase() || ''

    if (normalizedType.includes('TEMPLE')) {
      return templeIcon
    }

    return ghatIcon
  }

  const filterButtonClass = (category) =>
    `rounded-full px-5 py-2 text-sm font-semibold transition ${
      selectedCategory === category
        ? 'bg-saffron-500 text-white shadow-md'
        : 'border border-sand-200 bg-white text-night-900 hover:bg-sand-100 dark:border-white/10 dark:bg-night-900 dark:text-white'
    }`

  return (
    <>
      <PageHeader
        eyebrow="Explore Kashi"
        title="Discover Kashi on Map"
        description="Explore the famous ghats and temples of Varanasi."
      />

      <Container className="py-12 sm:py-16">

        {/* Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-night-900 dark:text-white">
            Explore nearby places
          </h2>

          <p className="mt-1 text-sm text-muted dark:text-slate-400">
            Showing {filteredPlaces.length} of {places.length} locations
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={filterButtonClass('ALL')}
          >
            All Places
          </button>

          <button
            onClick={() => setSelectedCategory('GHAT')}
            className={filterButtonClass('GHAT')}
          >
            🟠 Ghats
          </button>

          <button
            onClick={() => setSelectedCategory('TEMPLE')}
            className={filterButtonClass('TEMPLE')}
          >
            🔵 Temples
          </button>
        </div>

        {/* Loading */}
        {loading && !data && (
          <p className="mb-4 text-sm text-muted">
            Loading Kashi locations...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="mb-4 text-sm text-red-600">
            Could not load places. Please refresh the page.
          </p>
        )}

        {/* Map */}
        <div className="overflow-hidden rounded-3xl border border-sand-200 shadow-soft dark:border-white/10">
          <MapContainer
            center={ASSI_GHAT}
            zoom={13}
            scrollWheelZoom={true}
            className="h-[450px] w-full sm:h-[550px]"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredPlaces.map((place) => (
              <Marker
                key={place.id}
                position={[
                  Number(place.latitude),
                  Number(place.longitude),
                ]}
                icon={getPlaceIcon(place.type)}
              >
                <Popup>
                  <div className="min-w-40">
                    <h3 className="font-semibold">
                      {place.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-600">
                      {place.type}
                    </p>

                    <Link
                      to={`/destinations/${place.id}`}
                      className="mt-2 inline-block font-semibold text-amber-700"
                    >
                      Explore details →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Empty State */}
        {!loading && !error && filteredPlaces.length === 0 && (
          <p className="mt-4 text-sm text-muted dark:text-slate-400">
            No locations available in this category.
            Add coordinates from the Admin Panel.
          </p>
        )}

      </Container>
    </>
  )
}

// import { useMemo } from 'react'
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
// import L from 'leaflet'
// import 'leaflet/dist/leaflet.css'

// import Container from '@/components/Container'
// import PageHeader from '@/components/PageHeader'
// import { usePageTitle } from '@/hooks/usePageTitle'
// import { useApi } from '@/hooks/useApi'
// import { placeService } from '@/services/placeService'
// import { Link } from 'react-router-dom'

// const ASSI_GHAT = [25.2886477, 83.0067616]

// const placeIcon = L.divIcon({
//   className: '',
//   html: `
//     <div style="
//       width: 18px;
//       height: 18px;
//       background: #ea8512;
//       border: 3px solid white;
//       border-radius: 50%;
//       box-shadow: 0 2px 8px rgba(0,0,0,0.35);
//     "></div>
//   `,
//   iconSize: [18, 18],
//   iconAnchor: [9, 9],
// })

// export default function MapPage() {
//   usePageTitle('Explore Kashi Map')

//   const { data, loading, error } = useApi(
//     () =>
//       placeService.list({
//         page: 0,
//         size: 50,
//         sort: 'name,asc',
//       }),
//     [],
//   )

//   const places = useMemo(
//     () =>
//       (data?.content ?? []).filter((place) => {
//         const lat = Number(place.latitude)
//         const lng = Number(place.longitude)

//         return (
//           place.latitude != null &&
//           place.longitude != null &&
//           Number.isFinite(lat) &&
//           Number.isFinite(lng) &&
//           lat >= -90 &&
//           lat <= 90 &&
//           lng >= -180 &&
//           lng <= 180
//         )
//       }),
//     [data],
//   )

//   return (
//     <>
//       <PageHeader
//         eyebrow="Explore Kashi"
//         title="Discover Kashi on Map"
//         description="Explore the famous ghats and temples of Varanasi."
//       />

//       <Container className="py-12 sm:py-16">

//         <div className="mb-5">
//           <h2 className="text-xl font-semibold text-night-900 dark:text-white">
//             Explore nearby places
//           </h2>

//           <p className="mt-1 text-sm text-muted dark:text-slate-400">
//             {places.length} places available on the map
//           </p>
//         </div>

//         {loading && !data && (
//           <p className="mb-4 text-sm text-muted">
//             Loading Kashi locations...
//           </p>
//         )}

//         {error && (
//           <p className="mb-4 text-sm text-red-600">
//             Could not load places. Please refresh the page.
//           </p>
//         )}

//         <div className="overflow-hidden rounded-3xl border border-sand-200 shadow-soft dark:border-white/10">
//           <MapContainer
//             center={ASSI_GHAT}
//             zoom={13}
//             scrollWheelZoom={true}
//             className="h-[450px] w-full sm:h-[550px]"
//           >
//             <TileLayer
//               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />

//             {places.map((place) => (
//               <Marker
//                 key={place.id}
//                 position={[
//                   Number(place.latitude),
//                   Number(place.longitude),
//                 ]}
//                 icon={placeIcon}
//               >
//                 <Popup>
//                   <div className="min-w-40">
//                     <h3 className="font-semibold">
//                       {place.name}
//                     </h3>

//                     <p className="mt-1 text-xs text-gray-600">
//                       {place.type}
//                     </p>

//                     <Link
//                       to={`/destinations/${place.id}`}
//                       className="mt-2 inline-block font-semibold text-amber-700"
//                     >
//                       Explore details →
//                     </Link>
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>
//         </div>

//         {!loading && !error && places.length === 0 && (
//           <p className="mt-4 text-sm text-muted">
//             No locations with coordinates are available yet.
//             Add latitude and longitude from the Admin Panel.
//           </p>
//         )}

//       </Container>
//     </>
//   )
// }