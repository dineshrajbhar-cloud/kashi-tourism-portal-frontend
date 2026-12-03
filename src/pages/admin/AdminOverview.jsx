import { Link } from 'react-router-dom'
import { CalendarCheck, Image, MapPin, MessageSquare, Users } from 'lucide-react'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import Badge from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { adminService } from '@/services/adminService'
import { feedbackService } from '@/services/feedbackService'
import { galleryService } from '@/services/galleryService'
import { placeService } from '@/services/placeService'
import { formatCount, formatDate } from '@/utils/format'
import { placeTypeLabel } from '@/utils/placeTypes'

// The backend has no statistics endpoint, so the totals come from the `totalElements` of one-item pages.
async function loadSummary() {
  const results = await Promise.allSettled([
    placeService.list({ size: 1 }),
    placeService.list({ type: 'GHAT', size: 1 }),
    placeService.list({ type: 'TEMPLE', size: 1 }),
    galleryService.list({ size: 1 }),
    adminService.listUsers({ size: 1 }),
    feedbackService.list({ size: 5 }),
    placeService.list({ size: 5, sort: 'createdAt,desc' }),
  ])
  const value = (result) => (result.status === 'fulfilled' ? result.value : null)
  const [places, ghats, temples, gallery, users, feedback, recent] = results.map(value)
  const firstError = results.find((r) => r.status === 'rejected')?.reason
  return { places, ghats, temples, gallery, users, feedback, recent, allFailed: results.every((r) => r.status === 'rejected'), firstError }
}

function SummaryCard({ icon: Icon, label, value, detail, to }) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-100 text-saffron-700">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">{label}</p>
      </div>
      <p className="mt-6 font-display text-4xl font-semibold text-night-900">{value == null ? '-' : formatCount(value)}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </>
  )
  const classes = 'block rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 transition hover:-translate-y-0.5 hover:shadow-lift'
  return to ? <Link to={to} className={classes}>{body}</Link> : <div className={classes}>{body}</div>
}

export default function AdminOverview() {
  usePageTitle('Admin overview')
  const { data, loading, reload } = useApi(loadSummary, [])

  if (loading && !data) {
    return (
      <>
        <AdminPageHeader title="Overview" description="A snapshot of the portal." />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-44 rounded-3xl" />)}
        </div>
      </>
    )
  }

  if (data.allFailed) {
    return (
      <>
        <AdminPageHeader title="Overview" />
        <ErrorState message="The summary could not be loaded. Check that the backend is running and try again." onRetry={reload} />
      </>
    )
  }

  const { places, ghats, temples, gallery, users, feedback, recent } = data

  return (
    <>
      <AdminPageHeader title="Overview" description="A snapshot of the portal. Totals are read live from the backend." />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          icon={MapPin}
          label="Destinations"
          value={places?.totalElements}
          detail={ghats && temples ? `${formatCount(ghats.totalElements)} ghats, ${formatCount(temples.totalElements)} temples` : 'Ghats and temples'}
          to="/admin/places"
        />
        <SummaryCard icon={Image} label="Gallery" value={gallery?.totalElements} detail="Images in the gallery" to="/admin/gallery" />
        <SummaryCard icon={Users} label="Users" value={users?.totalElements} detail="Registered accounts" to="/admin/users" />
        <SummaryCard icon={MessageSquare} label="Feedback" value={feedback?.totalElements} detail="Messages received" to="/admin/feedback" />
        <div className="rounded-3xl border border-dashed border-night-200 bg-white/60 p-6">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-night-50 text-night-500">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <Badge tone="night">Not available yet</Badge>
          </div>
          <p className="mt-6 font-display text-2xl font-semibold text-night-900">Bookings</p>
          <p className="mt-1 text-sm text-muted">The backend has no booking service yet.</p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-night-900">Latest feedback</h2>
            <Link to="/admin/feedback" className="text-sm font-semibold text-saffron-700 hover:underline">View all</Link>
          </div>
          {feedback?.content?.length ? (
            <ul className="mt-5 divide-y divide-sand-200">
              {feedback.content.map((item) => (
                <li key={item.id} className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-semibold text-night-900">{item.name}</p>
                    <p className="shrink-0 text-xs text-muted">{formatDate(item.createdAt)}</p>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{item.message}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-muted">{feedback ? 'No feedback yet.' : 'Could not load feedback.'}</p>
          )}
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-night-900">Recently added places</h2>
            <Link to="/admin/places" className="text-sm font-semibold text-saffron-700 hover:underline">Manage</Link>
          </div>
          {recent?.content?.length ? (
            <ul className="mt-5 divide-y divide-sand-200">
              {recent.content.map((place) => (
                <li key={place.id} className="flex items-center justify-between gap-3 py-4">
                  <Link to={`/destinations/${place.id}`} className="truncate text-sm font-semibold text-night-900 hover:text-saffron-700">{place.name}</Link>
                  <Badge tone={place.type === 'TEMPLE' ? 'saffron' : 'ganga'}>{placeTypeLabel(place.type)}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-muted">{recent ? 'No places yet.' : 'Could not load places.'}</p>
          )}
        </section>
      </div>
    </>
  )
}
