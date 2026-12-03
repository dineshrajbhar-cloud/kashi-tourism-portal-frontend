import { useEffect, useState } from 'react'
import { AlertTriangle, X, CreditCard } from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'
import { usePageTitle } from '@/hooks/usePageTitle'

import {
  getMyBookings,
  cancelBooking,
  retryBookingPayment,
  verifyBookingPayment,
  handlePaymentFailure,
} from '@/services/bookingService'

// Load Razorpay Checkout SDK
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')

    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)

    document.body.appendChild(script)
  })
}

const formatDate = (date) => {
  if (!date) return 'N/A'

  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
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

export default function Bookings() {
  usePageTitle('My bookings')

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const [selectedBooking, setSelectedBooking] = useState(null)
  const [cancellingId, setCancellingId] = useState(null)
  const [cancelError, setCancelError] = useState('')

  const [retryingId, setRetryingId] = useState(null)

  useEffect(() => {
    fetchBookings()
  }, [page])

  // Fetch user bookings
  const fetchBookings = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getMyBookings({
        page,
        size: 10,
        sort: 'createdAt,desc',
      })

      setBookings(response.content || [])
      setTotalPages(response.totalPages || 0)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load your bookings. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Cancel booking
  const handleCancelBooking = async () => {
    if (!selectedBooking) return

    try {
      setCancellingId(selectedBooking.id)
      setCancelError('')

      await cancelBooking(selectedBooking.id)

      setSelectedBooking(null)

      await fetchBookings()
    } catch (err) {
      setCancelError(
        err.response?.data?.message ||
        'Unable to cancel booking. Please try again.'
      )
    } finally {
      setCancellingId(null)
    }
  }

  // Retry payment for existing booking
  const handleRetryPayment = async (bookingId) => {
    try {
      setRetryingId(bookingId)

      // 1. Create a new Razorpay order
      const booking = await retryBookingPayment(bookingId)

      // 2. Load Razorpay SDK
      const isLoaded = await loadRazorpayScript()

      if (!isLoaded) {
        throw new Error('Razorpay SDK failed to load.')
      }

      // 3. Configure Razorpay Checkout
      const options = {
        key: booking.razorpayKeyId,
        amount: booking.amountInPaise,
        currency: booking.currency,

        name: 'Kashi Tourism Portal',

        description: `Tour Booking - ${booking.placeName}`,

        order_id: booking.razorpayOrderId,

        theme: {
          color: '#ea580c',
        },

        // Payment success handler
        handler: async function (response) {
          try {
            await verifyBookingPayment({
              bookingId: booking.bookingId,

              razorpayOrderId:
                response.razorpay_order_id,

              razorpayPaymentId:
                response.razorpay_payment_id,

              razorpaySignature:
                response.razorpay_signature,
            })

            toast.success('Payment Successful!', {
              description: 'Your booking has been confirmed.',
            })

            await fetchBookings()
          } catch (error) {
            toast.error('Payment Verification Failed!', {
              description:
                error.response?.data?.message ||
                'Please contact support.',
            })
          } finally {
            setRetryingId(null)
          }
        },

        // Checkout dismissed
        modal: {
          ondismiss: function () {
            toast.info('Payment cancelled', {
              description: 'Your booking is still pending payment.',
            })

            setRetryingId(null)
          },
        },
      }

      const razorpay = new window.Razorpay(options)

      // Payment failed handler
      razorpay.on('payment.failed', async function (response) {
        try {
          await handlePaymentFailure(booking.bookingId, {
            razorpayOrderId: booking.razorpayOrderId,

            razorpayPaymentId:
              response.error?.metadata?.payment_id || null,

            errorCode:
              response.error?.code || 'PAYMENT_FAILED',

            errorDescription:
              response.error?.description ||
              'Your payment could not be completed.',
          })

          toast.error('Payment Failed!', {
            description: 'You can retry your payment.',
          })
        } catch (error) {
          console.error('Payment failure recording error:', error)

          toast.error('Payment Failed!', {
            description: 'Please check your booking status.',
          })
        } finally {
          setRetryingId(null)
        }
      })

      razorpay.open()

    } catch (error) {
      console.error('Retry Payment Error:', error)

      toast.error('Unable to Retry Payment', {
        description:
          error.response?.data?.message ||
          error.message ||
          'Something went wrong.',
      })

      setRetryingId(null)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold text-night-900 sm:text-4xl">
        My bookings
      </h1>

      <p className="mt-2 text-sm text-muted">
        View and track all your destination reservations.
      </p>

      {/* Loading */}
      {loading && (
        <div className="mt-10 text-center text-muted">
          Loading your bookings...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="mt-8 rounded-2xl bg-red-50 p-5 text-sm text-red-700">
          {error}

          <button
            onClick={fetchBookings}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty bookings */}
      {!loading && !error && bookings.length === 0 && (
        <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-soft ring-1 ring-sand-200">
          <h2 className="text-xl font-semibold text-night-900">
            No bookings yet
          </h2>

          <p className="mt-2 text-sm text-muted">
            You haven't booked any destinations yet.
          </p>

          <Button
            to="/destinations"
            variant="dark"
            className="mt-6"
          >
            Explore destinations
          </Button>
        </div>
      )}

      {/* Booking list */}
      {!loading && !error && bookings.length > 0 && (
        <>
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200"
              >
                {/* Booking header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted">
                      Booking #{booking.id}
                    </p>

                    <h2 className="mt-2 text-xl font-semibold text-night-900">
                      {booking.placeName}
                    </h2>

                    <p className="mt-1 text-sm text-muted">
                      Booking date: {formatDate(booking.bookingDate)}
                    </p>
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

                {/* Booking information */}
                <div className="mt-6 grid grid-cols-2 gap-5 border-t border-sand-200 pt-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted">Visitors</p>

                    <p className="mt-1 font-semibold text-night-900">
                      {booking.visitors}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Total amount</p>

                    <p className="mt-1 font-semibold text-night-900">
                      {formatAmount(booking.totalAmount)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted">Payment status</p>

                    <p className="mt-1 font-semibold text-night-900">
                      {booking.paymentStatus}
                    </p>
                  </div>
                </div>

                {/* Special request */}
                {booking.specialRequest && (
                  <div className="mt-5 rounded-xl bg-sand-50 p-4">
                    <p className="text-xs font-semibold text-muted">
                      Special request
                    </p>

                    <p className="mt-1 text-sm text-night-800">
                      {booking.specialRequest}
                    </p>
                  </div>
                )}

                {/* Booking actions */}
                <div className="mt-6 flex flex-wrap gap-3 border-t border-sand-200 pt-5">

                  {/* View details */}
                  <Button
                    to={`/dashboard/bookings/${booking.id}`}
                    variant="dark"
                  >
                    View Details
                  </Button>

                  {/* Retry payment */}
                  {booking.bookingType === 'PAID' &&
                    booking.paymentStatus === 'PENDING' &&
                    booking.bookingStatus === 'PENDING' && (
                      <Button
                        variant="outline"
                        disabled={retryingId === booking.id}
                        onClick={() => handleRetryPayment(booking.id)}
                      >
                        <CreditCard className="mr-2 h-4 w-4" />

                        {retryingId === booking.id
                          ? 'Processing...'
                          : 'Retry Payment'}
                      </Button>
                    )}

                  {/* Cancel booking */}
                  {(booking.bookingStatus === 'PENDING' ||
                    booking.bookingStatus === 'CONFIRMED') && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setCancelError('')
                        setSelectedBooking(booking)
                      }}
                    >
                      Cancel Booking
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                disabled={page === 0}
                onClick={() => setPage((prev) => prev - 1)}
              >
                Previous
              </Button>

              <span className="text-sm text-muted">
                Page {page + 1} of {totalPages}
              </span>

              <Button
                variant="outline"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Cancellation Modal */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-night-950/60 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!cancellingId) {
              setSelectedBooking(null)
              setCancelError('')
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={!!cancellingId}
              onClick={() => {
                setSelectedBooking(null)
                setCancelError('')
              }}
              className="absolute right-5 top-5 rounded-full p-2 text-muted transition hover:bg-sand-100 hover:text-night-900"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <h2
              id="cancel-title"
              className="mt-5 text-2xl font-semibold text-night-900"
            >
              Cancel Booking?
            </h2>

            <p className="mt-3 text-sm leading-6 text-muted">
              Are you sure you want to cancel your booking for{' '}
              <span className="font-semibold text-night-900">
                {selectedBooking.placeName}
              </span>
              ?
            </p>

            <div className="mt-5 rounded-2xl bg-sand-50 p-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Booking ID</span>

                <span className="font-semibold text-night-900">
                  #{selectedBooking.id}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-muted">Total amount</span>

                <span className="font-semibold text-night-900">
                  {formatAmount(selectedBooking.totalAmount)}
                </span>
              </div>

              {selectedBooking.paymentStatus === 'SUCCESS' && (
                <p className="mt-3 text-xs leading-5 text-red-600">
                  Cancellation does not automatically refund your payment.
                </p>
              )}
            </div>

            {cancelError && (
              <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {cancelError}
              </p>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                disabled={!!cancellingId}
                onClick={() => {
                  setSelectedBooking(null)
                  setCancelError('')
                }}
              >
                Keep Booking
              </Button>

              <button
                type="button"
                disabled={!!cancellingId}
                onClick={handleCancelBooking}
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cancellingId
                  ? 'Cancelling...'
                  : 'Yes, Cancel Booking'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
