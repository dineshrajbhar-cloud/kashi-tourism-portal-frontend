import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarCheck, Compass, Image, MessageSquare, ShieldCheck, User } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { usePageTitle } from '@/hooks/usePageTitle'
import { formatDate } from '@/utils/format'

function QuickLink({ to, icon: Icon, title, text }) {
  return (
    <Link
      to={to}
      className="group flex items-start gap-4 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 transition hover:-translate-y-0.5 hover:shadow-lift"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-saffron-100 text-saffron-700 transition group-hover:bg-saffron-500 group-hover:text-night-950">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="flex-1">
        <span className="flex items-center justify-between font-semibold text-night-900">
          {title}
          <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:text-saffron-700" aria-hidden="true" />
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
      </span>
    </Link>
  )
}

export default function DashboardHome() {
  usePageTitle('My dashboard')
  const { user, isAdmin } = useAuth()

  return (
    <>
      <section className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-night-800 via-night-700 to-saffron-700 p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-saffron-400/30 blur-3xl" />
        <div className="relative">
          <Badge tone="glass">{isAdmin ? 'Administrator' : 'Member'}</Badge>
          <h1 className="mt-5 text-3xl font-semibold text-balance text-white sm:text-5xl">Namaste, {user.name}</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-night-50">
            Welcome to your Kashi account. Member since {formatDate(user.createdAt)}.
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <QuickLink to="/destinations" icon={Compass} title="Explore destinations" text="Browse ghats and temples, with search and filters." />
        <QuickLink to="/dashboard/profile" icon={User} title="My profile" text="See the details saved on your account." />
        <QuickLink to="/gallery" icon={Image} title="Gallery" text="Photographs of the ghats and the city." />
        <QuickLink to="/contact" icon={MessageSquare} title="Send feedback" text="Tell us what to improve or add." />
        {isAdmin && (
          <QuickLink to="/admin" icon={ShieldCheck} title="Admin panel" text="Manage destinations, gallery, users and feedback." />
        )}
        <div className="flex items-start gap-4 rounded-3xl border border-dashed border-night-200 bg-white/60 p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-night-50 text-night-500">
            <CalendarCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="flex items-center gap-2 font-semibold text-night-900">
              My bookings <Badge tone="night" className="px-2 py-0.5 text-[0.65rem]">Soon</Badge>
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">Booking is not available yet. It will be added in a later release.</span>
          </span>
        </div>
      </div>
    </>
  )
}
