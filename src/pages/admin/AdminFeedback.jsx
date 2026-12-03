import { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import Badge from '@/components/ui/Badge'
import Pagination from '@/components/ui/Pagination'
import { TableSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { feedbackService } from '@/services/feedbackService'
import { getErrorMessage } from '@/utils/errors'
import { formatDate } from '@/utils/format'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

export default function AdminFeedback() {
  usePageTitle('Feedback')
  const [page, setPage] = useState(1)
  const { data, loading, error, reload } = useApi(() => feedbackService.list({ page: page - 1, size: PAGE_SIZE }), [page])
  const items = data?.content ?? []

  return (
    <>
      <AdminPageHeader title="Feedback" description="Messages sent through the contact form, newest first." />

      {error ? (
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      ) : loading && !data ? (
        <TableSkeleton rows={4} />
      ) : items.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No feedback yet" message="Messages from visitors will appear here." />
      ) : (
        <ul className={cn('space-y-4 transition-opacity', loading && 'opacity-60')}>
          {items.map((item) => (
            <li key={item.id} className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-night-900">{item.name}</p>
                  <a href={`mailto:${item.email}`} className="text-sm break-all text-saffron-700 hover:underline">{item.email}</a>
                </div>
                <div className="flex items-center gap-3">
                  {item.userId != null ? <Badge tone="ganga">Registered user</Badge> : <Badge tone="sand">Guest</Badge>}
                  <p className="text-xs text-muted">{formatDate(item.createdAt)}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-night-800">{item.message}</p>
            </li>
          ))}
        </ul>
      )}

      {data && <Pagination className="mt-8" page={page} totalPages={data.totalPages} onChange={setPage} />}
    </>
  )
}
