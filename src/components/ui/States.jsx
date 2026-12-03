import { RefreshCw, WifiOff } from 'lucide-react'
import Button from './Button'
import { cn } from '@/utils/cn'

export function EmptyState({ icon: Icon, title, message, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-3xl border border-dashed border-sand-300 bg-white/60 px-6 py-14 text-center',
        className,
      )}
    >
      {Icon && (
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-saffron-100 text-saffron-700">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      )}
      <h3 className="text-xl font-semibold text-night-900">{title}</h3>
      {message && <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function ErrorState({ message, onRetry, className }) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center rounded-3xl border border-sindoor-500/20 bg-sindoor-50 px-6 py-12 text-center',
        className,
      )}
    >
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-sindoor-600">
        <WifiOff className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-semibold text-night-900">We could not load this</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{message}</p>
      {onRetry && (
        <Button variant="dark" size="sm" onClick={onRetry} className="mt-5">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  )
}
