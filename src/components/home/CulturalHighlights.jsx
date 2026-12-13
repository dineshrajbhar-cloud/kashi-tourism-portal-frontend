import { Flame, Music2, Shirt, Sparkles, Sprout, UtensilsCrossed } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Ganga Aarti',
    text: 'Every evening, priests offer lamps, incense and chants to the river. Dashashwamedh Ghat hosts the best-known ceremony.',
  },
  {
    icon: Sparkles,
    title: 'Dev Deepawali',
    text: 'On Kartik Purnima, around November, the ghats are lined with thousands of earthen lamps in the festival of lights.',
  },
  {
    icon: Shirt,
    title: 'Banarasi silk',
    text: 'Brocade sarees woven with fine gold and silver thread have been made in the city for generations.',
  },
  {
    icon: Music2,
    title: 'Music and learning',
    text: 'Banaras has its own classical music tradition and a long history as a centre of Sanskrit scholarship.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Street food',
    text: 'Kachori and sabzi for breakfast, tamatar chaat in the afternoon, and a famous paan to finish the evening.',
  },
  {
    icon: Sprout,
    title: 'Sarnath nearby',
    text: 'A short trip from the city, Sarnath is where the Buddha gave his first sermon. A calm half-day outing.',
  },
]

export default function CulturalHighlights() {
  return (
    <section className="bg-sand-100 dark:bg-night-950 py-20 sm:py-28 transition-colors duration-300">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Cultural highlights"
          title="A city that is lived, not just visited"
          description="Beyond the monuments, Kashi is defined by its rituals, crafts, music and food."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={(index % 3) * 90}>
              <article
                className="
                  group h-full rounded-3xl
                  bg-white dark:bg-night-900
                  p-7 shadow-soft
                  ring-1 ring-sand-200 dark:ring-night-700
                  transition duration-300
                  hover:-translate-y-1 hover:shadow-lift
                "
              >
                <span
                  className="
                    flex h-12 w-12 items-center justify-center
                    rounded-2xl
                    bg-saffron-100 text-saffron-700
                    dark:bg-night-800 dark:text-saffron-300
                    transition duration-300
                    group-hover:bg-saffron-500
                    group-hover:text-night-950
                  "
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-xl font-semibold text-night-900 dark:text-white">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-night-200">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

// import { Flame, Music2, Shirt, Sparkles, Sprout, UtensilsCrossed } from 'lucide-react'
// import Container from '@/components/Container'
// import Reveal from '@/components/Reveal'
// import SectionHeading from '@/components/SectionHeading'

// const HIGHLIGHTS = [
//   {
//     icon: Flame,
//     title: 'Ganga Aarti',
//     text: 'Every evening, priests offer lamps, incense and chants to the river. Dashashwamedh Ghat hosts the best-known ceremony.',
//   },
//   {
//     icon: Sparkles,
//     title: 'Dev Deepawali',
//     text: 'On Kartik Purnima, around November, the ghats are lined with thousands of earthen lamps in the festival of lights.',
//   },
//   {
//     icon: Shirt,
//     title: 'Banarasi silk',
//     text: 'Brocade sarees woven with fine gold and silver thread have been made in the city for generations.',
//   },
//   {
//     icon: Music2,
//     title: 'Music and learning',
//     text: 'Banaras has its own classical music tradition and a long history as a centre of Sanskrit scholarship.',
//   },
//   {
//     icon: UtensilsCrossed,
//     title: 'Street food',
//     text: 'Kachori and sabzi for breakfast, tamatar chaat in the afternoon, and a famous paan to finish the evening.',
//   },
//   {
//     icon: Sprout,
//     title: 'Sarnath nearby',
//     text: 'A short trip from the city, Sarnath is where the Buddha gave his first sermon. A calm half-day outing.',
//   },
// ]

// export default function CulturalHighlights() {
//   return (
//     <section className="bg-sand-100 py-20 sm:py-28">
//       <Container>
//         <SectionHeading
//           align="center"
//           eyebrow="Cultural highlights"
//           title="A city that is lived, not just visited"
//           description="Beyond the monuments, Kashi is defined by its rituals, crafts, music and food."
//         />
//         <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {HIGHLIGHTS.map(({ icon: Icon, title, text }, index) => (
//             <Reveal key={title} delay={(index % 3) * 90}>
//               <article className="group h-full rounded-3xl bg-white p-7 shadow-soft ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
//                 <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-100 text-saffron-700 transition duration-300 group-hover:bg-saffron-500 group-hover:text-night-950">
//                   <Icon className="h-6 w-6" aria-hidden="true" />
//                 </span>
//                 <h3 className="mt-5 text-xl font-semibold text-night-900">{title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
//               </article>
//             </Reveal>
//           ))}
//         </div>
//       </Container>
//     </section>
//   )
// }
