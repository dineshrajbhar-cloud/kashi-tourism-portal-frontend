// import HeroScene from '@/components/art/HeroScene'
import HeroScene from '@/components/art/HeroScene'
import Container from '@/components/Container'

/** Dark banner used at the top of public inner pages. Sits under the fixed navbar. */
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-night-950">
      <HeroScene className="absolute inset-0 -z-10 h-full w-full opacity-45" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-night-950/85 via-night-950/55 to-night-950/90" />
      <Container className="pt-36 pb-16 sm:pt-40 sm:pb-20">
        {eyebrow && (
          <p className="animate-fade-up text-xs font-bold tracking-[0.22em] text-saffron-300 uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-4 max-w-3xl animate-fade-up text-4xl leading-tight font-semibold text-balance text-white [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-night-100 [animation-delay:160ms] sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8 animate-fade-up [animation-delay:240ms]">{children}</div>}
      </Container>
    </section>
  )
}
