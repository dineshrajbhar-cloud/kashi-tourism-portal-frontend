import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, LogOut, Menu, X } from 'lucide-react'
import Logo from '@/components/Logo'
import Badge from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { useSignOut } from '@/hooks/useSignOut'
import { cn } from '@/utils/cn'

function SidebarContent({ title, subtitle, links, onNavigate }) {
  const { user } = useAuth()
  const handleLogout = useSignOut()

  return (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-3 px-6 pt-7" onClick={onNavigate}>
        <Logo className="h-10 w-10" />
        <span className="leading-none">
          <span className="block font-display text-xl font-semibold text-white">{title}</span>
          <span className="mt-1 block text-[0.65rem] font-bold tracking-[0.22em] text-saffron-300 uppercase">{subtitle}</span>
        </span>
      </Link>

      <nav aria-label={`${title} navigation`} className="mt-8 flex-1 space-y-1 overflow-y-auto px-3">
        {links.map(({ to, label, icon: Icon, end, soon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition',
                isActive ? 'bg-white/12 text-white' : 'text-night-200 hover:bg-white/8 hover:text-white',
              )
            }
          >
            <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
            <span className="flex-1">{label}</span>
            {soon && <Badge tone="night" className="px-2 py-0.5 text-[0.65rem]">Soon</Badge>}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-night-200 transition hover:bg-white/8 hover:text-white"
        >
          <ArrowLeft className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" /> Back to website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-night-200 transition hover:bg-white/8 hover:text-white"
        >
          <LogOut className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" /> Sign out
        </button>
        <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/6 px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 text-sm font-bold text-night-950">
            {user?.name?.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-white">{user?.name}</span>
            <span className="block truncate text-xs text-night-300">{user?.email}</span>
          </span>
        </div>
      </div>
    </div>
  )
}

/** Dashboard shell: fixed sidebar on large screens, slide-over drawer on small ones. */
export default function SidebarLayout({ title, subtitle, links }) {
  const { pathname } = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => setDrawerOpen(false), [pathname])

  useEffect(() => {
    if (!drawerOpen) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setDrawerOpen(false)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  return (
    <div className="min-h-dvh bg-sand-100 dark:bg-night-950 transition-colors duration-300">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 bg-night-900 lg:block">
        <SidebarContent title={title} subtitle={subtitle} links={links} />
      </aside>

      <div className="sticky top-0 z-30 flex h-16 items-center justify-between bg-night-900 px-4 lg:hidden">
        <Link to="/" className="flex items-center gap-3">
          <Logo className="h-9 w-9" />
          <span className="font-display text-lg font-semibold text-white">{title}</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          className="rounded-full p-2.5 text-white hover:bg-white/10"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 animate-fade-in bg-night-950/60 backdrop-blur-sm"
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] animate-fade-in bg-night-900 shadow-lift">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="absolute top-4 right-3 rounded-full p-2 text-night-200 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent title={title} subtitle={subtitle} links={links} onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}

      <main className="lg:pl-72">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
