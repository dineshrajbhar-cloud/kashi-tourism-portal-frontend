import Button from '@/components/ui/Button'
import Container from '@/components/Container'
import Reveal from '@/components/Reveal'
import { useAuth } from '@/hooks/useAuth'

export default function CallToAction() {
  const { isAuthenticated } = useAuth()

  return (
    <section className="pb-4">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-night-800 via-night-700 to-saffron-700 px-6 py-14 text-center sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-saffron-400/30 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl leading-tight font-semibold text-balance text-white sm:text-5xl">Plan a visit that feels like Kashi</h2>
            <p className="mt-5 text-base leading-relaxed text-night-50 sm:text-lg">
              Create a free account to keep your details in one place, or send us a note if there is something you would
              like to see in the guide.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              {isAuthenticated ? (
                <Button to="/dashboard" size="lg">Go to my dashboard</Button>
              ) : (
                <Button to="/register" size="lg">Create an account</Button>
              )}
              <Button to="/contact" variant="light" size="lg">Share feedback</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
