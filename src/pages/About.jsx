import { CalendarDays, Landmark, MapPinned, Plane, Train, Waves } from 'lucide-react'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/ui/Button'
import { usePageTitle } from '@/hooks/usePageTitle'

const PILLARS = [
  {
    icon: Waves,
    title: 'The river and its ghats',
    text: 'Stone steps descend to the Ganga along the western bank of the city. Pilgrims bathe here at dawn, priests perform rituals, and boats glide past with the morning light.',
  },
  {
    icon: Landmark,
    title: 'Temples at every turn',
    text: 'From the Kashi Vishwanath Temple to small neighbourhood shrines, the old city is threaded with places of worship that are still part of daily life.',
  },
  {
    icon: MapPinned,
    title: 'A city of lanes',
    text: 'The old quarter is a maze of narrow alleys. Walk slowly and you will find sweet shops, weavers, music teachers and tiny courtyards.',
  },
]

const SEASONS = [
  { label: 'October to March', text: 'Cooler and the most comfortable time to walk the ghats. Dev Deepawali falls in November.' },
  { label: 'April to June', text: 'Very hot. Plan visits for early morning and evening.' },
  { label: 'July to September', text: 'Monsoon. The river rises and some lower ghats and steps can be under water.' },
]

export default function About() {
  usePageTitle('About Kashi')

  return (
    <>
      <PageHeader
        eyebrow="About Kashi"
        title="One of the world's oldest living cities"
        description="Kashi, Banaras and Varanasi are three names for the same city on the banks of the Ganga, long regarded as a centre of pilgrimage, learning and the arts."
      />

      {/* About the City */}
      <section className="bg-sand-50 py-16 transition-colors duration-300 dark:bg-night-950 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">

            <SectionHeading
              eyebrow="The city"
              title="Sacred to Hindus, loved by everyone who visits"
            />

            <div className="space-y-5 text-base leading-[1.85] text-night-800 dark:text-night-200">
              <p>
                Varanasi is traditionally known as the city of Lord Shiva.
                For many Hindus, a visit to the Ganga here, and above all
                the belief that death in Kashi leads to liberation, makes
                it one of the holiest places in India.
              </p>

              <p>
                The city is also known for scholarship, music and craft.
                Banaras is associated with its own style of classical music,
                with Sanskrit learning, and with the silk brocades that are
                woven in its neighbourhoods.
              </p>

              <p>
                This portal collects the ghats and temples of Varanasi in
                one place so that you can plan a visit that is curious,
                respectful and unhurried.
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* Three Pillars */}
      <section className="bg-sand-100 py-16 transition-colors duration-300 dark:bg-night-900 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">

            {PILLARS.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 100}>
                <article className="
                  h-full rounded-3xl
                  bg-white p-8
                  shadow-soft ring-1 ring-sand-200
                  transition duration-300
                  hover:-translate-y-1 hover:shadow-lift
                  dark:bg-night-800
                  dark:ring-night-700
                ">

                  <span className="
                    flex h-12 w-12 items-center justify-center
                    rounded-2xl bg-saffron-100 text-saffron-700
                    dark:bg-saffron-500/15
                    dark:text-saffron-300
                  ">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h2 className="mt-5 text-xl font-semibold text-night-900 dark:text-white">
                    {title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted dark:text-night-200">
                    {text}
                  </p>

                </article>
              </Reveal>
            ))}

          </div>
        </Container>
      </section>

      {/* Travel Information */}
      <section className="bg-sand-50 py-16 transition-colors duration-300 dark:bg-night-950 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

            {/* Seasons */}
            <div>
              <SectionHeading
                eyebrow="Plan your visit"
                title="When to go"
              />

              <ul className="mt-8 space-y-5">
                {SEASONS.map(({ label, text }) => (
                  <li key={label} className="flex gap-4">

                    <CalendarDays
                      className="mt-1 h-5 w-5 shrink-0 text-saffron-600 dark:text-saffron-300"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="font-semibold text-night-900 dark:text-white">
                        {label}
                      </p>

                      <p className="mt-1 text-sm leading-relaxed text-muted dark:text-night-200">
                        {text}
                      </p>
                    </div>

                  </li>
                ))}
              </ul>
            </div>

            {/* Transportation */}
            <div>
              <SectionHeading
                eyebrow="Getting there"
                title="Reaching Varanasi"
              />

              <ul className="mt-8 space-y-5">

                <li className="flex gap-4">
                  <Plane
                    className="mt-1 h-5 w-5 shrink-0 text-saffron-600 dark:text-saffron-300"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="font-semibold text-night-900 dark:text-white">
                      By air
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-night-200">
                      Lal Bahadur Shastri International Airport serves
                      Varanasi and is connected to major Indian cities.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <Train
                    className="mt-1 h-5 w-5 shrink-0 text-saffron-600 dark:text-saffron-300"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="font-semibold text-night-900 dark:text-white">
                      By rail
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-night-200">
                      Varanasi Junction is a major railway station with
                      frequent trains from across the country.
                    </p>
                  </div>
                </li>

              </ul>

              <p className="mt-6 text-xs text-muted dark:text-night-300">
                Check current schedules and local rules before you travel.
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* Respect Section */}
      <section className="bg-sand-50 pb-4 dark:bg-night-950">
        <Container>
          <Reveal className="
            rounded-[2rem]
            bg-night-900
            px-6 py-14
            text-center
            sm:px-14
            dark:bg-night-800
            dark:ring-1 dark:ring-night-700
          ">

            <h2 className="text-3xl font-semibold text-balance text-white sm:text-4xl">
              Visit with respect
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-night-100">
              Many ghats and temples are active places of worship,
              and some are places of mourning. Dress modestly, ask
              before taking photographs of people, and follow the
              instructions of temple staff.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/destinations" size="lg">
                Browse destinations
              </Button>

              <Button to="/contact" variant="light" size="lg">
                Ask a question
              </Button>
            </div>

          </Reveal>
        </Container>
      </section>
    </>
  )
}

// import { CalendarDays, Landmark, MapPinned, Plane, Train, Waves } from 'lucide-react'
// import Container from '@/components/Container'
// import PageHeader from '@/components/PageHeader'
// import Reveal from '@/components/Reveal'
// import SectionHeading from '@/components/SectionHeading'
// import Button from '@/components/ui/Button'
// import { usePageTitle } from '@/hooks/usePageTitle'

// const PILLARS = [
//   {
//     icon: Waves,
//     title: 'The river and its ghats',
//     text: 'Stone steps descend to the Ganga along the western bank of the city. Pilgrims bathe here at dawn, priests perform rituals, and boats glide past with the morning light.',
//   },
//   {
//     icon: Landmark,
//     title: 'Temples at every turn',
//     text: 'From the Kashi Vishwanath Temple to small neighbourhood shrines, the old city is threaded with places of worship that are still part of daily life.',
//   },
//   {
//     icon: MapPinned,
//     title: 'A city of lanes',
//     text: 'The old quarter is a maze of narrow alleys. Walk slowly and you will find sweet shops, weavers, music teachers and tiny courtyards.',
//   },
// ]

// const SEASONS = [
//   { label: 'October to March', text: 'Cooler and the most comfortable time to walk the ghats. Dev Deepawali falls in November.' },
//   { label: 'April to June', text: 'Very hot. Plan visits for early morning and evening.' },
//   { label: 'July to September', text: 'Monsoon. The river rises and some lower ghats and steps can be under water.' },
// ]

// export default function About() {
//   usePageTitle('About Kashi')

//   return (
//     <>
//       <PageHeader
//         eyebrow="About Kashi"
//         title="One of the world's oldest living cities"
//         description="Kashi, Banaras and Varanasi are three names for the same city on the banks of the Ganga, long regarded as a centre of pilgrimage, learning and the arts."
//       />

//       <Container className="py-16 sm:py-24">
//         <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
//           <SectionHeading
//             eyebrow="The city"
//             title="Sacred to Hindus, loved by everyone who visits"
//           />
//           <div className="space-y-5 text-base leading-[1.85] text-night-800">
//             <p>
//               Varanasi is traditionally known as the city of Lord Shiva. For many Hindus, a visit to the Ganga here, and
//               above all the belief that death in Kashi leads to liberation, makes it one of the holiest places in India.
//             </p>
//             <p>
//               The city is also known for scholarship, music and craft. Banaras is associated with its own style of
//               classical music, with Sanskrit learning, and with the silk brocades that are woven in its neighbourhoods.
//             </p>
//             <p>
//               This portal collects the ghats and temples of Varanasi in one place so that you can plan a visit that is
//               curious, respectful and unhurried.
//             </p>
//           </div>
//         </div>
//       </Container>

//       <section className="bg-sand-100 py-16 sm:py-24">
//         <Container>
//           <div className="grid gap-6 md:grid-cols-3">
//             {PILLARS.map(({ icon: Icon, title, text }, index) => (
//               <Reveal key={title} delay={index * 100}>
//                 <article className="h-full rounded-3xl bg-white p-8 shadow-soft ring-1 ring-sand-200">
//                   <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-100 text-saffron-700">
//                     <Icon className="h-6 w-6" aria-hidden="true" />
//                   </span>
//                   <h2 className="mt-5 text-xl font-semibold text-night-900">{title}</h2>
//                   <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
//                 </article>
//               </Reveal>
//             ))}
//           </div>
//         </Container>
//       </section>

//       <Container className="py-16 sm:py-24">
//         <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
//           <div>
//             <SectionHeading eyebrow="Plan your visit" title="When to go" />
//             <ul className="mt-8 space-y-5">
//               {SEASONS.map(({ label, text }) => (
//                 <li key={label} className="flex gap-4">
//                   <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
//                   <div>
//                     <p className="font-semibold text-night-900">{label}</p>
//                     <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <SectionHeading eyebrow="Getting there" title="Reaching Varanasi" />
//             <ul className="mt-8 space-y-5">
//               <li className="flex gap-4">
//                 <Plane className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
//                 <div>
//                   <p className="font-semibold text-night-900">By air</p>
//                   <p className="mt-1 text-sm leading-relaxed text-muted">
//                     Lal Bahadur Shastri International Airport serves Varanasi and is connected to major Indian cities.
//                   </p>
//                 </div>
//               </li>
//               <li className="flex gap-4">
//                 <Train className="mt-1 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
//                 <div>
//                   <p className="font-semibold text-night-900">By rail</p>
//                   <p className="mt-1 text-sm leading-relaxed text-muted">
//                     Varanasi Junction is a major railway station with frequent trains from across the country.
//                   </p>
//                 </div>
//               </li>
//             </ul>
//             <p className="mt-6 text-xs text-muted">Check current schedules and local rules before you travel.</p>
//           </div>
//         </div>
//       </Container>

//       <Container className="pb-4">
//         <Reveal className="rounded-[2rem] bg-night-900 px-6 py-14 text-center sm:px-14">
//           <h2 className="text-3xl font-semibold text-balance text-white sm:text-4xl">Visit with respect</h2>
//           <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-night-100">
//             Many ghats and temples are active places of worship, and some are places of mourning. Dress modestly, ask
//             before taking photographs of people, and follow the instructions of temple staff.
//           </p>
//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             <Button to="/destinations" size="lg">Browse destinations</Button>
//             <Button to="/contact" variant="light" size="lg">Ask a question</Button>
//           </div>
//         </Reveal>
//       </Container>
//     </>
//   )
// }
