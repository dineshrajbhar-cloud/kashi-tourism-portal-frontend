import { CheckCircle2, Info, XCircle, X } from 'lucide-react'
import { cn } from '@/utils/cn'

const styles = {
  success: { icon: CheckCircle2, accent: 'text-ganga-600', bar: 'bg-ganga-500' },
  error: { icon: XCircle, accent: 'text-sindoor-600', bar: 'bg-sindoor-500' },
  info: { icon: Info, accent: 'text-night-600', bar: 'bg-saffron-500' },
}

export default function Toaster({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
    >
      {toasts.map((item) => {
        const { icon: Icon, accent, bar } = styles[item.type]
        return (
          <div
            key={item.id}
            role={item.type === 'error' ? 'alert' : 'status'}
            className="pointer-events-auto relative flex w-full max-w-sm animate-toast-in items-start gap-3 overflow-hidden rounded-2xl bg-white py-4 pr-3 pl-5 shadow-lift ring-1 ring-sand-200"
          >
            <span className={cn('absolute inset-y-0 left-0 w-1', bar)} aria-hidden="true" />
            <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', accent)} aria-hidden="true" />
            <p className="flex-1 text-sm leading-relaxed text-night-900">{item.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(item.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-muted transition hover:bg-sand-100 hover:text-night-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
