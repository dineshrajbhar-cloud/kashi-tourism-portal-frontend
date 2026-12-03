import { useCallback, useEffect, useState } from 'react'
import {
  CalendarCheck,
  CheckCircle,
  Clock,
  XCircle,
  Users,
  RefreshCw,
  Eye,
  Check,
  X,
} from 'lucide-react'
import { toast } from 'sonner'

import AdminPageHeader from '@/components/admin/AdminPageHeader'
import { usePageTitle } from '@/hooks/usePageTitle'
import {
  getAllBookings,
  getBookingStatistics,
  updateBookingStatus,
} from '@/services/adminBookingService'

const STATUS_STYLES = {
  PENDING: 'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-700',
  COMPLETED: 'bg-blue-100 text-blue-700',
}

const STAT_CARDS = [
  {
    key: 'totalBookings',
    label: 'Total Bookings',
    icon: CalendarCheck,
    color: 'text-indigo-600 bg-indigo-100',
  },
  {
    key: 'pendingBookings',
    label: 'Pending',
    icon: Clock,
    color: 'text-amber-600 bg-amber-100',
  },
  {
    key: 'confirmedBookings',
    label: 'Confirmed',
    icon: CheckCircle,
    color: 'text-green-600 bg-green-100',
  },
  {
    key: 'cancelledBookings',
    label: 'Cancelled',
    icon: XCircle,
    color: 'text-red-600 bg-red-100',
  },
]

export default function AdminBookings() {
  usePageTitle('Manage bookings')

  const [bookings, setBookings] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [filter, setFilter] = useState('ALL')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [selectedBooking, setSelectedBooking] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)

      const [bookingData, statsData] = await Promise.all([
        getAllBookings({
          page,
          size: 10,
          sort: 'createdAt,desc',
        }),
        getBookingStatistics(),
      ])

      setBookings(bookingData.content || [])
      setTotalPages(bookingData.totalPages || 0)
      setStatistics(statsData)
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to load bookings.'
      )
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleStatusUpdate = async (bookingId, status) => {
    try {
      setUpdatingId(bookingId)

      await updateBookingStatus(bookingId, status)

      toast.success(`Booking ${status.toLowerCase()} successfully.`)

      setSelectedBooking(null)
      await fetchData()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to update booking.'
      )
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredBookings =
    filter === 'ALL'
      ? bookings
      : bookings.filter((booking) => booking.bookingStatus === filter)

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Booking Management"
        description="Monitor and manage destination bookings."
      />

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.key}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900">
                    {statistics?.[card.key] ?? 0}
                  </h3>
                </div>

                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bookings Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Bookings
            </h2>
            <p className="text-sm text-gray-500">
              Review and manage customer bookings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="REJECTED">Rejected</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="COMPLETED">Completed</option>
            </select>

            <button
              onClick={fetchData}
              disabled={loading}
              className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50 disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-3">Booking</th>
                <th className="px-5 py-3">Destination</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Visitors</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                    Loading bookings...
                  </td>
                </tr>
              ) : filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center text-gray-500">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-semibold text-gray-900">
                      #{booking.id}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-800">
                      {booking.placeName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {booking.bookingDate}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1">
                        <Users size={15} />
                        {booking.visitors}
                      </span>
                    </td>

                    <td className="px-5 py-4 font-medium">
                      ₹{Number(booking.totalAmount).toLocaleString('en-IN')}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        booking.bookingType === 'FREE'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}>
                        {booking.bookingType}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        STATUS_STYLES[booking.bookingStatus] || 'bg-gray-100 text-gray-700'
                      }`}>
                        {booking.bookingStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="rounded-lg border p-2 text-gray-600 hover:bg-gray-100"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>

                        {booking.bookingType === 'FREE' &&
                          booking.bookingStatus === 'PENDING' && (
                            <>
                              <button
                                onClick={() => handleStatusUpdate(booking.id, 'CONFIRMED')}
                                disabled={updatingId === booking.id}
                                className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 disabled:opacity-50"
                                title="Confirm"
                              >
                                <Check size={16} />
                              </button>

                              <button
                                onClick={() => handleStatusUpdate(booking.id, 'REJECTED')}
                                disabled={updatingId === booking.id}
                                className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100 disabled:opacity-50"
                                title="Reject"
                              >
                                <X size={16} />
                              </button>
                            </>
                          )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t px-5 py-4">
          <p className="text-sm text-gray-500">
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(0, prev - 1))}
              disabled={page === 0 || loading}
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page + 1 >= totalPages || loading}
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Booking Details #{selectedBooking.id}
              </h2>

              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <Detail label="Customer Name" value={selectedBooking.customerName || 'N/A'} />
              <Detail label="Mobile Number" value={selectedBooking.customerPhone || 'N/A'} />
              <Detail label="Destination" value={selectedBooking.placeName} />
              <Detail label="Booking Date" value={selectedBooking.bookingDate} />
              <Detail label="Visitors" value={selectedBooking.visitors} />
              <Detail label="Booking Type" value={selectedBooking.bookingType} />
              <Detail label="Total Amount" value={`₹${selectedBooking.totalAmount}`} />
              <Detail label="Booking Status" value={selectedBooking.bookingStatus} />
              <Detail label="Payment Status" value={selectedBooking.paymentStatus} />
              <Detail label="Special Request" value={selectedBooking.specialRequest || 'None'} />
              <Detail
                label="Created At"
                value={selectedBooking.createdAt
                  ? new Date(selectedBooking.createdAt).toLocaleString()
                  : 'N/A'}
              />
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full rounded-lg bg-gray-900 py-2.5 font-medium text-white hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="text-right font-medium text-gray-900">{value}</span>
    </div>
  )
}

