import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { usePageTitle } from '@/hooks/usePageTitle'
import { getBookingDetails } from '@/services/bookingService'

const formatDate = (date) => {
  if (!date) return 'N/A'

  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const formatAmount = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount || 0)

const statusStyles = {
  PENDING: 'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-700',
  COMPLETED: 'bg-blue-100 text-blue-700',
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-semibold text-night-900">
        {value ?? 'N/A'}
      </p>
    </div>
  )
}

export default function BookingDetails() {
  usePageTitle('Booking details')

  const { id } = useParams()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await getBookingDetails(id)
        setBooking(response)
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load booking details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBooking()
  }, [id])

  return (
    <div>
      <Link
        to="/dashboard/bookings"
        className="inline-flex items-center gap-2 text-sm font-semibold text-night-700 hover:text-night-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        My bookings
      </Link>

      <h1 className="mt-4 text-3xl font-semibold text-night-900 sm:text-4xl">
        Booking details
      </h1>

      {loading && (
        <p className="mt-8 text-sm text-muted">
          Loading booking details...
        </p>
      )}

      {!loading && error && (
        <div className="mt-8 rounded-2xl bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && booking && (
        <div className="mt-8 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <p className="text-sm text-muted">
                Booking #{booking.id}
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-night-900">
                {booking.placeName}
              </h2>
            </div>

            <div className="flex flex-wrap items-start gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[booking.bookingStatus] ||
                  'bg-gray-100 text-gray-700'
                }`}
              >
                {booking.bookingStatus}
              </span>

              <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-night-800">
                {booking.bookingType}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-sand-200 pt-6 sm:grid-cols-2">
            <DetailItem
              label="Booking date"
              value={formatDate(booking.bookingDate)}
            />

            <DetailItem
              label="Number of visitors"
              value={booking.visitors}
            />

            <DetailItem
              label="Total amount"
              value={formatAmount(booking.totalAmount)}
            />

            <DetailItem
              label="Payment status"
              value={booking.paymentStatus}
            />

            <DetailItem
              label="Booking created on"
              value={formatDate(booking.createdAt)}
            />

            <DetailItem
              label="Destination ID"
              value={booking.placeId}
            />
          </div>

          {booking.specialRequest && (
            <div className="mt-8 rounded-2xl bg-sand-50 p-5">
              <p className="text-sm font-semibold text-night-900">
                Special request
              </p>

              <p className="mt-2 text-sm leading-6 text-muted">
                {booking.specialRequest}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// import { ArrowLeft } from 'lucide-react'
// import { Link, useParams } from 'react-router-dom'
// import ComingSoon from '@/components/ComingSoon'
// import { usePageTitle } from '@/hooks/usePageTitle'

// export default function BookingDetails() {
//   usePageTitle('Booking details')
//   const { id } = useParams()
//   return (
//     <>
//       <Link to="/dashboard/bookings" className="inline-flex items-center gap-2 text-sm font-semibold text-night-700 hover:text-night-900">
//         <ArrowLeft className="h-4 w-4" aria-hidden="true" /> My bookings
//       </Link>
//       <h1 className="mt-4 text-3xl font-semibold text-night-900 sm:text-4xl">Booking details</h1>
//       <div className="mt-8">
//         <ComingSoon title="Booking details are not available yet">
//           <p>
//             Booking <span className="font-semibold text-night-900">#{id}</span> cannot be shown because the backend does not
//             have a booking service yet.
//           </p>
//         </ComingSoon>
//       </div>
//     </>
//   )
// }
