import { Link } from 'react-router-dom'
import Logo from '@/components/Logo'
import Container from '@/components/Container'
import { useAuth } from '@/hooks/useAuth'

function FooterLinks({ title, links }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-saffron-300 uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="text-sm text-night-100 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { isAuthenticated } = useAuth()

  return (
    <footer className="relative mt-24 overflow-hidden bg-night-950 text-night-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-saffron-500/60 to-transparent" />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-11 w-11" />
              <span className="font-display text-2xl font-semibold text-white">Kashi</span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-night-200">
              A guide to Varanasi, one of the world's oldest living cities: its ghats on the Ganga, its temples, and the
              everyday rituals that fill every sunrise.
            </p>
          </div>

          <FooterLinks
            title="Explore"
            links={[
              { to: '/destinations', label: 'All destinations' },
              { to: '/destinations?type=GHAT', label: 'Ghats' },
              { to: '/destinations?type=TEMPLE', label: 'Temples' },
              { to: '/gallery', label: 'Gallery' },
            ]}
          />
          <FooterLinks
            title="Discover"
            links={[
              { to: '/about', label: 'About Kashi' },
              { to: '/contact', label: 'Contact and feedback' },
            ]}
          />
          <FooterLinks
            title="Your account"
            links={
              isAuthenticated
                ? [
                    { to: '/dashboard', label: 'My dashboard' },
                    { to: '/dashboard/profile', label: 'Profile' },
                  ]
                : [
                    { to: '/login', label: 'Sign in' },
                    { to: '/register', label: 'Create an account' },
                  ]
            }
          />
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-night-300 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Kashi Tourism Portal</p>
          <p>Visit with respect: many ghats and temples are places of worship and mourning.</p>
        </div>
      </Container>
    </footer>
  )
}
