import { Flame, Landmark, Sunrise, Store } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'

const STEPS = [
  { icon: Sunrise, time: 'Before sunrise', title: 'A boat along the ghats', text: 'See the riverfront wake up: bathers, priests and the first light on the stone steps.' },
  { icon: Landmark, time: 'Morning', title: 'Temples and old lanes', text: 'Visit a temple while it is quiet, then lose yourself in the narrow lanes of the old city.' },
  { icon: Store, time: 'Afternoon', title: 'Silk, sweets and rest', text: 'Browse the weavers\' markets, try local sweets, or take a short trip to Sarnath.' },
  { icon: Flame, time: 'Evening', title: 'Ganga Aarti', text: 'End the day at the river as lamps, bells and chants fill the air.' },
]

export default function DayInKashi() {
  return (
    <section className="relative overflow-hidden bg-night-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-saffron-500/15 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          tone="light"
          eyebrow="Plan your day"
          title="One day in Kashi"
          description="A simple rhythm that follows the sun and the river. Adjust it to your pace."
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, time, title, text }, index) => (
            <Reveal as="li" key={title} delay={index * 100} className="relative rounded-3xl bg-white/6 p-7 ring-1 ring-white/10 backdrop-blur-sm">
              <span className="font-display text-5xl font-semibold text-saffron-500/40">{String(index + 1).padStart(2, '0')}</span>
              <Icon className="mt-4 h-7 w-7 text-saffron-300" aria-hidden="true" />
              <p className="mt-5 text-xs font-bold tracking-[0.2em] text-saffron-300 uppercase">{time}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-night-100">{text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
