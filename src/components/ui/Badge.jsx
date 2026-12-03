import { cn } from '@/utils/cn'

const tones = {
  saffron: 'bg-saffron-100 text-saffron-800',
  ganga: 'bg-ganga-100 text-ganga-800',
  night: 'bg-night-100 text-night-700',
  sand: 'bg-sand-200 text-night-800',
  glass: 'bg-white/85 text-night-900 backdrop-blur',
}

export default function Badge({ tone = 'saffron', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
