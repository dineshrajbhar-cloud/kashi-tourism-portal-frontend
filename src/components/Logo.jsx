import { useId } from 'react'

/** Small emblem: a temple spire over the ghat steps, on a dawn gradient. */
export default function Logo({ className = 'h-10 w-10' }) {
  const id = `logo-${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f2c5c" />
          <stop offset="0.6" stopColor="#d9603f" />
          <stop offset="1" stopColor="#f99f2f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
      <circle cx="32" cy="38" r="9" fill="#ffe3a0" />
      <path d="M32 10c-3 7-9 13-9 22h18c0-9-6-15-9-22z" fill="#15132e" />
      <rect x="14" y="44" width="36" height="4" rx="2" fill="#15132e" />
      <rect x="10" y="50" width="44" height="4" rx="2" fill="#15132e" opacity=".7" />
    </svg>
  )
}
