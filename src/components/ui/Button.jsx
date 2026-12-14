import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 select-none disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-saffron-500 text-night-950 shadow-md hover:bg-saffron-400 active:bg-saffron-600 dark:bg-[#f99f2f] dark:text-[#0e0c20] dark:hover:bg-[#ffb95c] dark:shadow-lg',
  dark: 'bg-night-800 text-sand-50 hover:bg-night-700 active:bg-night-900',
  outline: 'border border-night-200 bg-white/70 text-night-800 hover:border-night-400 hover:bg-white',
  light: 'bg-white/15 text-white ring-1 ring-white/40 backdrop-blur hover:bg-white/25',
  ghost: 'text-night-700 hover:bg-night-50',
  danger: 'bg-sindoor-600 text-white hover:bg-sindoor-700',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

/** Renders a router Link when `to` is given, an <a> when `href` is given, otherwise a <button>. */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} disabled={loading || disabled} {...props}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}
