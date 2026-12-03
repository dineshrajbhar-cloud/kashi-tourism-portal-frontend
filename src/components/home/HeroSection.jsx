import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Compass,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import Button from '@/components/ui/Button'
import Container from '@/components/Container'
import { formatCount } from '@/utils/format'

const slides = [

  {
    eyebrow: 'HAR HAR MAHADEV · THE CITY OF SHIVA',
    title: 'Where Lord Shiva resides eternally',
    description:
      'Discover the divine land of Mahadev, where faith meets eternity and every corner echoes with the sacred chants of Har Har Mahadev.',
    image: '/shankar-ji.jpg',
    primary: 'Explore Kashi',
    secondary: 'Discover Spirituality',
    primaryLink: '/destinations',
    secondaryLink: '/about',
  },
  {
    eyebrow: 'THE CITY OF CULTURE AND TRADITIONS',
    title: 'Every street tells a story',
    description: 'Discover the vibrant culture and unforgettable experiences of Banaras.',
    image: '/banaras-city.jpg',
    primary: 'Explore Kashi',
    secondary: 'View Gallery',
    primaryLink: '/destinations',
    secondaryLink: '/gallery',
  },
  {
    eyebrow: 'VARANASI · BANARAS · KASHI',
    title: 'Where every sunrise is a prayer',
    description: 'Experience the beautiful sunrise over the sacred Ganga.',
    image: '/varanasi-sunrise.jpg',
    primary: 'Explore destinations',
    secondary: 'See the ghats',
    primaryLink: '/destinations',
    secondaryLink: '/destinations?type=GHAT',
  },
  {
    eyebrow: 'THE DIVINE GANGA AARTI',
    title: 'Experience the magic of Ganga Aarti',
    description: 'Witness the magnificent evening rituals of Varanasi.',
    image: '/ganga-aarti.jpg',
    primary: 'Explore Ghats',
    secondary: 'Discover Kashi',
    primaryLink: '/destinations?type=GHAT',
    secondaryLink: '/destinations',
  },
  {
    eyebrow: 'ANCIENT TEMPLES · ETERNAL FAITH',
    title: 'Discover the soul of ancient Kashi',
    description: 'Explore the sacred temples and spiritual heritage of Banaras.',
    image: '/kashi-temple.jpg',
    primary: 'Explore Temples',
    secondary: 'Discover Places',
    primaryLink: '/destinations?type=TEMPLE',
    secondaryLink: '/destinations',
  },
  {
  eyebrow: 'THE SPIRITUAL SOUL OF BANARAS',
    title: 'Where spirituality meets eternity',
    description:
      'Meet the timeless traditions of Kashi, where saints, sadhus and seekers find peace along the sacred banks of the Ganga.',
    image: '/sadhu-baba.jpg',
    primary: 'Explore Kashi',
    secondary: 'Discover Culture',
    primaryLink: '/destinations',
    secondaryLink: '/about',
  },
  
]

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-3xl font-semibold text-white">
        {formatCount(value)}
      </p>
      <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-saffron-200 uppercase">
        {label}
      </p>
    </div>
  )
}

export default function HeroSection({ stats }) {
  const [activeSlide, setActiveSlide] = useState(0)

  const currentSlide = slides[activeSlide]

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative isolate flex min-h-[100svh] overflow-hidden bg-night-950">

      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ease-in-out ${
            activeSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-night-950/85 via-night-950/45 to-night-950/10" />

      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-night-950/60 to-transparent" />

      {/* Main Content */}
      <Container className="flex flex-col justify-center pt-28 pb-36">

        <p
          key={`eyebrow-${activeSlide}`}
          className="inline-flex animate-fade-up items-center gap-2 text-xs font-bold tracking-[0.24em] text-saffron-200 uppercase"
        >
          <Compass className="h-4 w-4" />
          {currentSlide.eyebrow}
        </p>

        <h1
          key={`title-${activeSlide}`}
          className="mt-6 max-w-3xl animate-fade-up text-5xl leading-[1.05] font-semibold text-balance text-white sm:text-6xl lg:text-7xl"
        >
          {currentSlide.title}
        </h1>

        <p
          key={`description-${activeSlide}`}
          className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-white sm:text-lg"
        >
          {currentSlide.description}
        </p>

        {/* Buttons */}
        <div
          key={`buttons-${activeSlide}`}
          className="mt-9 flex animate-fade-up flex-wrap gap-4"
        >
          <Button to={currentSlide.primaryLink} size="lg">
            {currentSlide.primary}
            <ArrowRight className="h-5 w-5" />
          </Button>

          <Button
            to={currentSlide.secondaryLink}
            variant="light"
            size="lg"
          >
            {currentSlide.secondary}
          </Button>
        </div>

        {/* Statistics */}
        {stats && (
          <dl className="mt-14 flex gap-10">
            <Stat value={stats.ghats} label="Ghats" />
            <Stat value={stats.temples} label="Temples" />
          </dl>
        )}

      </Container>

      {/* Previous / Next Controls */}
      <div className="absolute right-8 bottom-24 z-10 flex items-center gap-3 sm:right-12">

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
        >
          <ChevronRight />
        </button>

      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">

        {slides.map((slide, index) => (
          <button
            key={slide.image}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? 'w-10 bg-saffron-400'
                : 'w-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}

      </div>

    </section>
  )
}

// import { ArrowRight, Compass } from 'lucide-react'
// // import HeroScene from '@/components/art/HeroScene'
// import HeroScene from '@/components/art/HeroScene'
// import Button from '@/components/ui/Button'
// import Container from '@/components/Container'
// import { formatCount } from '@/utils/format'

// function Stat({ value, label }) {
//   return (
//     <div>
//       <p className="font-display text-3xl font-semibold text-white">{formatCount(value)}</p>
//       <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-saffron-200 uppercase">{label}</p>
//     </div>
//   )
// }

// /** `stats` is { ghats, temples } with real totals from the API, or null while unavailable. */
// export default function HeroSection({ stats }) {
//   return (
//     <section className="relative isolate flex min-h-[100svh] overflow-hidden bg-night-950">
//       <HeroScene className="absolute inset-0 -z-10 h-full w-full" />
//       <div className="absolute inset-0 -z-10 bg-linear-to-r from-night-950/80 via-night-950/30 to-transparent" />
//       <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-night-950/70 to-transparent" />

//       <Container className="flex flex-col justify-center pt-28 pb-24">
//         <p className="inline-flex animate-fade-up items-center gap-2 text-xs font-bold tracking-[0.24em] text-saffron-200 uppercase">
//           <Compass className="h-4 w-4" aria-hidden="true" />
//           Varanasi &middot; Banaras &middot; Kashi
//         </p>
//         <h1 className="mt-6 max-w-3xl animate-fade-up text-5xl leading-[1.05] font-semibold text-balance text-white [animation-delay:100ms] sm:text-6xl lg:text-7xl">
//           Where every sunrise is a prayer
//         </h1>
//         <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-night-50 [animation-delay:200ms] sm:text-lg">
//           Walk the ghats at dawn, watch the evening aarti glow on the Ganga, and wander through temples that have drawn
//           pilgrims for centuries.
//         </p>

//         <div className="mt-9 flex animate-fade-up flex-wrap gap-4 [animation-delay:300ms]">
//           <Button to="/destinations" size="lg">
//             Explore destinations
//             <ArrowRight className="h-5 w-5" aria-hidden="true" />
//           </Button>
//           <Button to="/destinations?type=GHAT" variant="light" size="lg">
//             See the ghats
//           </Button>
//         </div>

//         {stats && (
//           <dl className="mt-14 flex animate-fade-up gap-10 [animation-delay:420ms]">
//             <Stat value={stats.ghats} label={stats.ghats === 1 ? 'Ghat' : 'Ghats'} />
//             <Stat value={stats.temples} label={stats.temples === 1 ? 'Temple' : 'Temples'} />
//           </dl>
//         )}
//       </Container>
//     </section>
//   )
// }
