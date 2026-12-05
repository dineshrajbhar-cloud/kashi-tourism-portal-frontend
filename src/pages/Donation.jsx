import { useState } from 'react'

import {
    createDonationOrder,
    verifyDonationPayment
} from '@/services/donationService'
import { toast } from 'sonner'

const quickAmounts = [100, 500, 1000, 2000]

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

export default function Donation() {

    const [formData, setFormData] = useState({
        donorName: '',
        donorEmail: '',
        donorPhone: '',
        amount: 100,
    })

    const [loading, setLoading] = useState(false)

    // Handle form inputs
    const handleChange = (e) => {

        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    // Handle contribution
    const handleDonate = async (e) => {

        e.preventDefault()

        try {

            setLoading(true)

            // 1. Load Razorpay SDK
            const isLoaded = await loadRazorpayScript()

            if (!isLoaded) {
                throw new Error('Razorpay SDK failed to load.')
            }

            // 2. Create order through backend
            const order = await createDonationOrder({
                ...formData,
                amount: Number(formData.amount),
            })

            // 3. Razorpay Checkout options
            const options = {

                key: order.razorpayKeyId,

                amount: order.amount,

                currency: order.currency,

                name: 'Kashi Tourism Portal',

                description: 'Voluntary contribution to support Kashi Tourism Portal',

                order_id: order.razorpayOrderId,

                prefill: {
                    name: formData.donorName,
                    email: formData.donorEmail,
                    contact: formData.donorPhone,
                },

                theme: {
                    color: '#ea580c',
                },

                // 4. Payment Success Handler
                handler: async function (response) {

                    try {

                        setLoading(true)

                        console.log(
                            'Razorpay Payment Response:',
                            response
                        )

                        // 5. Verify payment through backend
                        const verificationResponse =
                            await verifyDonationPayment({

                                razorpay_order_id:
                                    response.razorpay_order_id,

                                razorpay_payment_id:
                                    response.razorpay_payment_id,

                                razorpay_signature:
                                    response.razorpay_signature,

                            })

                        console.log(
                            'Payment Verification:',
                            verificationResponse
                        )

                        toast.success('Contribution Successful!', {
                            description: 'Thank you! Your contribution has been verified successfully.',
                            duration: 5000,
                        })

                    } catch (error) {

                        console.error(
                            'Payment Verification Error:',
                            error
                        )

                        toast.error('Payment Verification Failed!', {
                            description:
                                error.response?.data?.message ||
                                'Payment verification failed. Please contact support.',
                            duration: 6000,
                        })

                    } finally {

                        setLoading(false)

                    }
                },

                // Checkout closed
                modal: {

                    ondismiss: function () {

                        console.log('Razorpay Checkout closed.')

                        setLoading(false)
                    },
                },
            }

            // 6. Open Razorpay Checkout
            const razorpay = new window.Razorpay(options)

            // Payment Failed Handler
            razorpay.on('payment.failed', function (response) {

                toast.error('Payment Failed!', {
                    description:
                        response.error.description ||
                        'Your payment could not be completed. Please try again.',
                    duration: 5000,
                })

                setLoading(false)
            })

            razorpay.open()

        } catch (error) {

            console.error('Contribution Error:', error)

            if (error.response?.status === 401) {

                toast.error('Sign In Required', {
                    description: 'Please sign in first to support Kashi Tourism Portal.',
                    duration: 5000,
                })

            } else if (error.response?.status === 403) {

                toast.error('Access Denied', {
                    description: 'You are not authorized to perform this action.',
                    duration: 5000,
                })

            } else {

                toast.error('Unable to Process Contribution', {
                    description:
                        error.response?.data?.message ||
                        error.message ||
                        'Something went wrong. Please try again.',
                    duration: 5000,
                })
            }

        } finally {

            setLoading(false)
        }
    }

    return (

        <div className="min-h-screen bg-gray-50 px-4 py-12">

            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">

                {/* Page Header */}
                <div className="mb-8 text-center">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Support Kashi Tourism Portal
                    </h1>

                    <p className="mt-3 text-gray-600">
                        Your voluntary contribution helps us cover server costs,
                        maintain this platform, and keep this digital Kashi travel
                        guide free for travelers.
                    </p>

                </div>

                {/* Contribution Form */}
                <form
                    onSubmit={handleDonate}
                    className="space-y-5"
                >

                    {/* Full Name */}
                    <div>

                        <label className="mb-2 block font-medium">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="donorName"
                            value={formData.donorName}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            className="w-full rounded-lg border p-3"
                            placeholder="Enter your name"
                        />

                    </div>

                    {/* Email Address */}
                    <div>

                        <label className="mb-2 block font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="donorEmail"
                            value={formData.donorEmail}
                            onChange={handleChange}
                            required
                            maxLength={150}
                            className="w-full rounded-lg border p-3"
                            placeholder="Enter your email"
                        />

                    </div>

                    {/* Mobile Number */}
                    <div>

                        <label className="mb-2 block font-medium">
                            Mobile Number
                        </label>

                        <input
                            type="tel"
                            name="donorPhone"
                            value={formData.donorPhone}
                            onChange={handleChange}
                            required
                            maxLength={10}
                            pattern="[0-9]{10}"
                            className="w-full rounded-lg border p-3"
                            placeholder="10-digit mobile number"
                        />

                    </div>

                    {/* Quick Contribution Amounts */}
                    <div>

                        <label className="mb-3 block font-medium">
                            Select Contribution Amount
                        </label>

                        <div className="grid grid-cols-2 gap-3">

                            {quickAmounts.map((amount) => (

                                <button
                                    key={amount}
                                    type="button"
                                    onClick={() =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            amount,
                                        }))
                                    }
                                    className={`rounded-lg border p-3 font-semibold transition ${
                                        Number(formData.amount) === amount
                                            ? 'border-orange-600 bg-orange-50 text-orange-700'
                                            : 'border-gray-300 hover:border-orange-400'
                                    }`}
                                >
                                    ₹{amount}
                                </button>

                            ))}

                        </div>

                    </div>

                    {/* Custom Contribution Amount */}
                    <div>

                        <label className="mb-2 block font-medium">
                            Custom Contribution Amount (₹)
                        </label>

                        <input
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            min="1"
                            step="0.01"
                            required
                            className="w-full rounded-lg border p-3"
                        />

                    </div>

                    {/* Support Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
                    >
                        {loading
                            ? 'Processing...'
                            : 'Support Now'}
                    </button>

                </form>

            </div>

        </div>
    )
}
