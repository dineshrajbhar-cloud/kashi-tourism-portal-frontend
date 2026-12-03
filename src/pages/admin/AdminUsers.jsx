import { useState } from 'react'
import { Users } from 'lucide-react'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import Badge from '@/components/ui/Badge'
import Pagination from '@/components/ui/Pagination'
import { TableSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/States'
import { useApi } from '@/hooks/useApi'
import { usePageTitle } from '@/hooks/usePageTitle'
import { adminService } from '@/services/adminService'
import { getErrorMessage } from '@/utils/errors'
import { formatDate } from '@/utils/format'
import { GENDERS } from '@/utils/validators'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

export default function AdminUsers() {
  usePageTitle('Manage users')
  const [page, setPage] = useState(1)
  const { data, loading, error, reload } = useApi(() => adminService.listUsers({ page: page - 1, size: PAGE_SIZE }), [page])
  const users = data?.content ?? []

  return (
    <>
      <AdminPageHeader
        title="Users"
        description="Everyone who has registered, newest first. The backend currently allows viewing users only: roles cannot be changed and accounts cannot be removed from here."
      />

      {error ? (
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      ) : loading && !data ? (
        <TableSkeleton />
      ) : users.length === 0 ? (
        <EmptyState icon={Users} title="No users yet" message="Registered accounts will be listed here." />
      ) : (
        <div className={cn('overflow-x-auto rounded-3xl bg-white shadow-soft ring-1 ring-sand-200 transition-opacity', loading && 'opacity-60')}>
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-sand-100 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              <tr>
                <th scope="col" className="px-6 py-4">Name</th>
                <th scope="col" className="px-6 py-4">Email</th>
                <th scope="col" className="px-6 py-4">City</th>
                <th scope="col" className="px-6 py-4">Gender</th>
                <th scope="col" className="px-6 py-4">Role</th>
                <th scope="col" className="px-6 py-4">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-sand-50">
                  <td className="px-6 py-4 font-semibold text-night-900">{user.name}</td>
                  <td className="px-6 py-4 text-muted">{user.email}</td>
                  <td className="px-6 py-4 text-muted">{user.city || '-'}</td>
                  <td className="px-6 py-4 text-muted">{GENDERS.find((g) => g.value === user.gender)?.label ?? '-'}</td>
                  <td className="px-6 py-4">
                    <Badge tone={user.role === 'ADMIN' ? 'saffron' : 'night'}>{user.role === 'ADMIN' ? 'Admin' : 'User'}</Badge>
                  </td>
                  <td className="px-6 py-4 text-muted">{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && <Pagination className="mt-8" page={page} totalPages={data.totalPages} onChange={setPage} />}
    </>
  )
}
