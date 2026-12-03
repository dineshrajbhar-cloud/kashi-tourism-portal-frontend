import { cn } from '@/utils/cn'

export function Skeleton({ className }) {
  return <div aria-hidden="true" className={cn('skeleton rounded-lg', className)} />
}

export function PlaceCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-sand-200" aria-hidden="true">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-20 rounded-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  )
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="space-y-3" aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-14 w-full rounded-xl" />
      ))}
    </div>
  )
}

export function PageLoader({ label = 'Loading' }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4" role="status">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-saffron-200 border-t-saffron-500" />
      <span className="text-sm text-muted">{label}...</span>
    </div>
  )
}
