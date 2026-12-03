import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { PageLoader } from '@/components/ui/Skeleton'

/**
 * Only ADMIN accounts get through. This hides pages from other users, but it is not the security
 * boundary: the backend rejects admin API calls from non-admins with 403 regardless of the UI.
 */
export default function AdminRoute() {
  const { status, isAuthenticated, isAdmin } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <PageLoader label="Checking your session" />
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  if (!isAdmin) return <Navigate to="/forbidden" replace />
  return <Outlet />
}
