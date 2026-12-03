import { useState } from 'react'
// import { createBooking, verifyBookingPayment } from '@/services/bookingService'
import {
    createBooking,
    verifyBookingPayment,
    handlePaymentFailure
} from '@/services/bookingService'
import { toast } from 'sonner'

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

export default function BookingCheckout({ place, onBookingSuccess }) {

    const [formData, setFormData] = useState({
        bookingDate: '',
        visitors: 1,
        specialRequest: ''
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleBooking = async (e) => {

        e.preventDefault()

        try {

            setLoading(true)

            // 1. Create booking through backend
            const booking = await createBooking({
                placeId: place.id,
                bookingDate: formData.bookingDate,
                visitors: Number(formData.visitors),
                specialRequest: formData.specialRequest
            })

            // 2. FREE booking
            if (booking.bookingType === 'FREE') {

                toast.success('Booking Request Submitted!', {
                    description: 'Your free booking request has been submitted.'
                })

                onBookingSuccess?.(booking)

                setLoading(false)
                return
            }

            // 3. Load Razorpay SDK
            const isLoaded = await loadRazorpayScript()

            if (!isLoaded) {
                throw new Error('Razorpay SDK failed to load.')
            }

            // 4. Open Razorpay Checkout
            const options = {

                key: booking.razorpayKeyId,

                amount: booking.amountInPaise,

                currency: booking.currency,

                name: 'Kashi Tourism Portal',

                description: `Tour Booking - ${booking.placeName}`,

                order_id: booking.razorpayOrderId,

                theme: {
                    color: '#ea580c'
                },

                // 5. Payment success handler
                handler: async function (response) {

                    try {

                        const verificationResponse =
                            await verifyBookingPayment({

                                bookingId: booking.bookingId,

                                razorpayOrderId:
                                    response.razorpay_order_id,

                                razorpayPaymentId:
                                    response.razorpay_payment_id,

                                razorpaySignature:
                                    response.razorpay_signature
                            })

                        toast.success('Booking Confirmed!', {
                            description: 'Your payment has been verified successfully.'
                        })

                        onBookingSuccess?.({
                            ...booking,
                            paymentVerified: true,
                            verificationResponse
                        })

                    } catch (error) {

                        toast.error('Payment Verification Failed!', {
                            description:
                                error.response?.data?.message ||
                                'Please contact support.'
                        })

                    } finally {

                        setLoading(false)
                    }
                },

                // 6. Checkout closed
                modal: {
                    ondismiss: function () {

                        toast.info('Payment cancelled', {
                            description: 'Your booking is still pending payment.'
                        })

                        setLoading(false)
                    }
                }
            }

            const razorpay = new window.Razorpay(options)

            // 7. Payment failed handler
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
                            'Your payment could not be completed.'

                    })

                    toast.error('Payment Failed!', {
                        description:
                            response.error?.description ||
                            'Your payment could not be completed. You can retry payment.'
                    })

                } catch (error) {

                    console.error('Payment Failure Recording Error:', error)

                    toast.error('Payment Failed!', {
                        description:
                            'Payment could not be completed. Please check your booking status.'
                    })

                } finally {

                    setLoading(false)
                }
            })
            razorpay.open()

        } catch (error) {

            console.error('Booking Error:', error)

            toast.error('Unable to Create Booking', {
                description:
                    error.response?.data?.message ||
                    error.message ||
                    'Something went wrong.'
            })

            setLoading(false)
        }
    }

    if (!place?.bookingAvailable) {
        return (
            <p className="text-red-600">
                Booking is not available for this destination.
            </p>
        )
    }

    const totalAmount =
        place.bookingType === 'PAID'
            ? Number(place.pricePerPerson) * Number(formData.visitors)
            : 0

    return (

        <form onSubmit={handleBooking} className="space-y-5">

            <div>
                <label className="mb-2 block font-medium">
                    Booking Date
                </label>

                <input
                    type="date"
                    name="bookingDate"
                    value={formData.bookingDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full rounded-lg border p-3"
                />
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Number of Visitors
                </label>

                <input
                    type="number"
                    name="visitors"
                    value={formData.visitors}
                    onChange={handleChange}
                    min="1"
                    max="20"
                    required
                    className="w-full rounded-lg border p-3"
                />
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Special Request
                </label>

                <textarea
                    name="specialRequest"
                    value={formData.specialRequest}
                    onChange={handleChange}
                    maxLength={1000}
                    rows={3}
                    className="w-full rounded-lg border p-3"
                    placeholder="Any special requirements?"
                />
            </div>

            <div className="rounded-lg bg-orange-50 p-4">

                <p className="font-semibold">
                    {place.bookingType === 'FREE'
                        ? 'Free Tour'
                        : 'Paid Tour'}
                </p>

                <p className="mt-2">
                    Price per person: ₹{place.pricePerPerson}
                </p>

                <p className="mt-1 font-bold text-orange-700">
                    Total Amount: ₹{totalAmount.toFixed(2)}
                </p>

            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
            >
                {loading
                    ? 'Processing...'
                    : place.bookingType === 'FREE'
                        ? 'Request Booking'
                        : `Pay ₹${totalAmount.toFixed(2)}`}
            </button>

        </form>
    )
}