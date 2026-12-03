import { ShieldAlert } from 'lucide-react'
import Container from '@/components/Container'
import Button from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function Forbidden() {
  usePageTitle('Access denied')
  const { isAuthenticated } = useAuth()
  return (
    <Container className="flex min-h-[100svh] flex-col items-center justify-center pt-24 pb-16 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sindoor-50 text-sindoor-600">
        <ShieldAlert className="h-9 w-9" aria-hidden="true" />
      </span>
      <p className="mt-8 font-display text-7xl font-semibold text-night-900">403</p>
      <h1 className="mt-3 text-3xl font-semibold text-night-900">You do not have access to this page</h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        This area is only available to administrators. If you think this is a mistake, please contact the portal team.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button to="/">Back to home</Button>
        {isAuthenticated && (
          <Button to="/dashboard" variant="outline">
            My dashboard
          </Button>
        )}
      </div>
    </Container>
  )
}
