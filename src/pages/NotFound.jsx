import { Compass } from 'lucide-react'
import PlaceArt from '@/components/art/PlaceArt'
// import PlaceArt from '/components/ai/art/PlaceArt'
import Container from '@/components/Container'
import Button from '@/components/ui/Button'
import { usePageTitle } from '@/hooks/usePageTitle'


export default function NotFound({
  title = 'This path leads nowhere',
  message = 'The page you are looking for does not exist. It may have moved, or the link may be mistyped.',
}) {
  usePageTitle('Page not found')
  return (
    <Container className="grid min-h-[100svh] items-center gap-12 pt-32 pb-20 lg:grid-cols-2">
      <div>
        <p className="font-display text-8xl font-semibold text-saffron-500 sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-night-900 sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{message}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/">Back to home</Button>
          <Button to="/destinations" variant="outline">
            <Compass className="h-4 w-4" aria-hidden="true" /> Explore destinations
          </Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-[2rem] shadow-lift">
        <PlaceArt type="TEMPLE" seed={2} label="a temple at dusk" className="aspect-[4/3] w-full" />
      </div>
    </Container>
  )
}
