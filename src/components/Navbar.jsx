import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  X,
  Sparkles,
} from 'lucide-react'

import Logo from '@/components/Logo'
import Button from '@/components/ui/Button'
import AiAssistant from '@/components/ai/AiAssistant'

import { useAuth } from '@/hooks/useAuth'
import { useSignOut } from '@/hooks/useSignOut'
import { cn } from '@/utils/cn'
import NotificationBell from '@/components/notifications/NotificationBell'


const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/destinations', label: 'Destinations' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Kashi' },
  { to: '/contact', label: 'Contact' },
  // { to: '/donation', label: 'Donate' },
  { to: '/donation', label: 'Support Us' },
  
]

/* =========================
   Desktop User Dropdown
========================= */


function UserMenu({ solid }) {
  const { user, isAdmin } = useAuth()
  const signOut = useSignOut()

  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleLogout = () => {
    setOpen(false)
    signOut()
  }

  const itemClass =
    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-night-800 hover:bg-sand-100'

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          'flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 text-sm font-semibold transition',
          solid
            ? 'text-night-800 hover:bg-night-50'
            : 'text-white hover:bg-white/15',
        )}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron-500 text-sm font-bold text-night-950">
          {user?.name?.charAt(0).toUpperCase() || (
            <User className="h-4 w-4" />
          )}
        </span>

        <span className="hidden max-w-[8rem] truncate lg:block">
          {user?.name || 'My Account'}
        </span>

        <ChevronDown
          className={cn(
            'h-4 w-4 transition',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-3 w-64 animate-fade-in rounded-2xl bg-white p-2 shadow-lift ring-1 ring-sand-200"
        >
          <div className="border-b border-sand-200 px-3 pt-2 pb-3">
            <p className="truncate text-sm font-semibold text-night-900">
              {user?.name}
            </p>

            <p className="truncate text-xs text-muted">
              {user?.email}
            </p>
          </div>

          <div className="pt-2">
            <Link
              role="menuitem"
              to="/dashboard"
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              <LayoutDashboard
                className="h-4 w-4"
                aria-hidden="true"
              />
              My dashboard
            </Link>

            <Link
              role="menuitem"
              to="/dashboard/profile"
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Profile
            </Link>

            {isAdmin && (
              <Link
                role="menuitem"
                to="/admin"
                onClick={() => setOpen(false)}
                className={itemClass}
              >
                <ShieldCheck
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                Admin panel
              </Link>
            )}

            <button
              role="menuitem"
              type="button"
              onClick={handleLogout}
              className={cn(itemClass, 'text-sindoor-600')}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* =========================
   Main Navbar
========================= */

export default function Navbar() {
  const { pathname } = useLocation()
  const { isAuthenticated, status } = useAuth()

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isAiOpen, setIsAiOpen] = useState(false)

  // Dark / Light Theme
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => {
    setIsDark((prev) => !prev)
  }

  const overHero = pathname === '/'
  const solid = !overHero || scrolled || mobileOpen

  /* Navbar background on scroll */

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  /* Close mobile menu after route change */

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  /* Close menus on Escape */

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setIsAiOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const linkClass = ({ isActive }) =>
    cn(
      'rounded-full px-4 py-2 text-sm font-semibold transition',
      solid
        ? isActive
          ? 'bg-saffron-100 text-saffron-800'
          : 'text-night-700 hover:bg-night-50'
        : isActive
          ? 'bg-white/20 text-white'
          : 'text-white/90 hover:bg-white/15',
    )

  const toggleAiAssistant = () => {
    setIsAiOpen((previous) => !previous)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition duration-300',
          solid
            ? 'bg-sand-50/92 shadow-[0_1px_0_0_var(--color-sand-200)] backdrop-blur-lg'
            : 'bg-transparent',
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Logo */}

          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label="Kashi Tourism Portal home"
          >
            <Logo className="h-10 w-10" />

            <span className="leading-none">
              <span
                className={cn(
                  'block font-display text-xl font-semibold',
                  solid ? 'text-night-900' : 'text-white',
                )}
              >
                Kashi
              </span>

              <span
                className={cn(
                  'block text-[0.65rem] font-bold tracking-[0.22em] uppercase',
                  solid
                    ? 'text-saffron-700'
                    : 'text-saffron-200',
                )}
              >
                Tourism Portal
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            {/* Desktop AI Button */}

            {/* <button
              type="button"
              onClick={toggleAiAssistant}
              aria-expanded={isAiOpen}
              aria-label="Toggle Kashi AI Assistant"
              className={cn(
                'whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition',
                solid
                  ? 'bg-saffron-100 text-saffron-800 hover:bg-saffron-200'
                  : 'bg-white/15 text-white hover:bg-white/25',
              )}
            >
              ✨ AI Assistant
            </button> */}

          </div>

          {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={cn(
                'hidden md:flex rounded-full p-2.5 transition',
                solid
                  ? 'text-night-800 hover:bg-night-50'
                  : 'text-white hover:bg-white/15'
              )}
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Desktop Authentication */}

            <div className="hidden items-center gap-2 md:flex">
              {status === 'loading' ? null : isAuthenticated ? (
                  <>
                      <NotificationBell />
                      <UserMenu solid={solid} />
                  </>
              ) : (
                  <>
                      <Button
                          to="/login"
                          variant={solid ? 'ghost' : 'light'}
                          size="sm"
                      >
                          Sign in
                      </Button>

                      <Button to="/register" size="sm">
                          Create account
                      </Button>
                  </>
              )}
            </div>

          {/* Mobile Menu Toggle */}

  <div className="flex items-center gap-1 md:hidden">

  {/* Mobile Notification Bell */}
  {status !== 'loading' && isAuthenticated && (
    <NotificationBell />
  )}

          {/* Mobile Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className={cn(
            'rounded-full p-2.5 transition',
            solid
              ? 'text-night-800 hover:bg-night-50'
              : 'text-white hover:bg-white/15'
          )}
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

    {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((previous) => !previous)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className={cn(
                'rounded-full p-2.5',
                solid
                  ? 'text-night-800 hover:bg-night-50'
                  : 'text-white hover:bg-white/15',
              )}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

          </div>
        </nav>

        {/* Mobile Navigation */}

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="animate-fade-in border-t border-sand-200 bg-sand-50 px-4 pt-3 pb-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-base font-semibold',
                      isActive
                        ? 'bg-saffron-100 text-saffron-800'
                        : 'text-night-800 hover:bg-night-50',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Mobile Authentication */}

            <div className="mt-4 flex flex-col gap-3 border-t border-sand-200 pt-4">
              {status === 'loading' ? null : isAuthenticated ? (
                <MobileAccount />
              ) : (
                <>
                  <Button to="/login" variant="outline">
                    Sign in
                  </Button>

                  <Button to="/register">
                    Create account
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

    {/* Floating AI Assistant Button */}

    <button
  type="button"
  onClick={toggleAiAssistant}
  aria-expanded={isAiOpen}
  aria-label="Ask AI"
  className="
    fixed top-20 right-3 z-[60]
    md:top-[88px] md:right-40
    inline-flex w-max items-center justify-center gap-1.5
    h-10 px-3 md:px-4
    whitespace-nowrap
    rounded-full
    border border-white/40
    bg-white/15
    backdrop-blur-xl
    text-orange-700
    shadow-[0_8px_32px_rgba(0,0,0,0.12)]
    ring-1 ring-white/20
    transition-all duration-300
    hover:bg-white/25
    hover:scale-105
    active:scale-95"
>
  <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-5 md:w-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M11 2l1.8 5.2L18 9l-5.2 1.8L11 16l-1.8-5.2L4 9l5.2-1.8L11 2z" />
    <path d="M18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" />
  </svg>
  <span className="font-serif text-sm font-extrabold italic tracking-wide">
    Ask AI
  </span>
</button>

    {/* AI Assistant Panel */}

      {isAiOpen && (
        <AiAssistant
          onClose={() => setIsAiOpen(false)}
        />
      )}
    </>
  )
}

/* =========================
   Mobile Account Actions
========================= */

function MobileAccount() {
  const { user, isAdmin } = useAuth()
  const signOut = useSignOut()

  return (
    <>
      <p className="px-1 text-sm text-muted">
        Signed in as{' '}
        <span className="font-semibold text-night-900">
          {user?.name}
        </span>
      </p>

      {/* <div className="flex items-center justify-between rounded-lg border border-line p-3">
        <span className="text-sm font-medium text-night-900">
          Notifications
        </span>
        <NotificationBell />
      </div> */}

      <Button to="/dashboard" variant="outline">
        My dashboard
      </Button>

      <Button to="/dashboard/profile" variant="outline">
        Profile
      </Button>

      {isAdmin && (
        <Button to="/admin" variant="dark">
          <ShieldCheck className="mr-2 inline h-4 w-4" />
          Admin panel
        </Button>
      )}

      <Button
        variant="ghost"
        className="text-sindoor-600"
        onClick={signOut}
      >
        <LogOut className="mr-2 inline h-4 w-4" />
        Sign out
      </Button>
    </>
  )
}
