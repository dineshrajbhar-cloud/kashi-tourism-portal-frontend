import { api } from '@/services/api'

// Create a new booking
export const createBooking = async (bookingData) => {
    const response = await api.post('/bookings', bookingData)
    return response.data
}

// Verify booking payment
export const verifyBookingPayment = async (paymentData) => {
    const response = await api.post(
        '/bookings/verify-payment',
        paymentData
    )
    return response.data
}

// Get logged-in user's bookings
export const getMyBookings = async (params = {}) => {
    const response = await api.get('/bookings/my-bookings', {
        params
    })
    return response.data
}

export const getBookingDetails = async (bookingId) => {
  const response = await api.get(`/bookings/${bookingId}`)
  return response.data
}

export const cancelBooking = async (bookingId) => {
  const response = await api.patch(`/bookings/${bookingId}/cancel`)
  return response.data
}

// Handle booking payment failure
export const handlePaymentFailure = async (bookingId, failureData) => {
    const response = await api.post(
        `/bookings/${bookingId}/payment-failure`,
        failureData
    )
    return response.data
}

export const retryBookingPayment = async (bookingId) => {
    const response = await api.post(
        `/bookings/${bookingId}/retry-payment`
    )
    return response.data
}