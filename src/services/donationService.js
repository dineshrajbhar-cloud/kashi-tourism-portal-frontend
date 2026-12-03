import { api } from '@/services/api'

// Create Razorpay Order
export const createDonationOrder = async (donationData) => {
    const response = await api.post(
        '/donations/create-order',
        donationData
    )

    return response.data
}

// Verify Razorpay Payment
export const verifyDonationPayment = async (paymentData) => {
    const response = await api.post(
        '/donations/verify-payment',
        paymentData
    )

    return response.data
}

// Fetch all donations (Admin)
export const getAllDonations = async () => {
    const response = await api.get('/admin/donations')
    return response.data
}