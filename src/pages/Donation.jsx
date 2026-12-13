import { useState } from 'react'
import {
  Heart,
  ShieldCheck,
  IndianRupee,
} from 'lucide-react'

import {
  createDonationOrder,
  verifyDonationPayment,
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

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    )

    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(true), { once: true })
      existingScript.addEventListener('error', () => resolve(false), { once: true })
      return
    }

    const script = document.createElement('script')

    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true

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

  // Select quick amount
  const handleAmountSelect = (amount) => {
    setFormData((prev) => ({
      ...prev,
      amount,
    }))
  }

  // Handle contribution
  const handleDonate = async (e) => {
    e.preventDefault()

    if (loading) return

    const amount = Number(formData.amount)

    if (!Number.isFinite(amount) || amount < 1) {
      toast.error('Invalid Contribution Amount', {
        description: 'Please enter a valid amount.',
      })
      return
    }

    if (!/^[0-9]{10}$/.test(formData.donorPhone)) {
      toast.error('Invalid Mobile Number', {
        description: 'Please enter a valid 10-digit mobile number.',
      })
      return
    }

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
        amount,
      })

      // 3. Razorpay Checkout options
      const options = {
        key: order.razorpayKeyId,

        amount: order.amount,

        currency: order.currency,

        name: 'Kashi Tourism Portal',

        description:
          'Voluntary contribution to support Kashi Tourism Portal',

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
              verificationResponse,
            )

            toast.success('Contribution Successful!', {
              description:
                'Thank you! Your contribution has been verified successfully.',
              duration: 5000,
            })
          } catch (error) {
            console.error(
              'Payment Verification Error:',
              error,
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
            response.error?.description ||
            'Your payment could not be completed. Please try again.',
          duration: 5000,
        })

        setLoading(false)
      })

      razorpay.open()
    } catch (error) {
      console.error('Contribution Error:', error)

      setLoading(false)

      if (error.response?.status === 401) {
        toast.error('Sign In Required', {
          description:
            'Please sign in first to support Kashi Tourism Portal.',
        })
      } else if (error.response?.status === 403) {
        toast.error('Access Denied', {
          description:
            'You are not authorized to perform this action.',
        })
      } else {
        toast.error('Unable to Process Contribution', {
          description:
            error.response?.data?.message ||
            error.message ||
            'Something went wrong. Please try again.',
        })
      }
    }
  }

  return (
    <main className="min-h-screen bg-sand-50 px-4 py-12 transition-colors duration-300 dark:bg-night-950 sm:py-16">

      <div className="mx-auto max-w-3xl">

        {/* Donation Card */}
        <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-soft dark:border-night-700 dark:bg-night-900">

          {/* Header */}
          <div className="px-6 pt-8 text-center sm:px-10 sm:pt-10">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-saffron-100 text-saffron-700 dark:bg-night-800 dark:text-saffron-300">

              <Heart className="h-7 w-7" />

            </div>

            <h1 className="text-3xl font-semibold text-night-900 dark:text-white sm:text-4xl">
              Support Kashi Tourism Portal
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted dark:text-night-200">
              Your voluntary contribution helps us cover server costs,
              maintain this platform, and keep this digital Kashi
              travel guide free for travelers.
            </p>

          </div>

          {/* Contribution Form */}
          <form
            onSubmit={handleDonate}
            className="space-y-6 px-6 py-8 sm:px-10 sm:py-10"
          >

            {/* Full Name */}
            <div>

              <label
                htmlFor="donorName"
                className="mb-2 block text-sm font-semibold text-night-900 dark:text-night-100"
              >
                Full Name
              </label>

              <input
                id="donorName"
                type="text"
                name="donorName"
                value={formData.donorName}
                onChange={handleChange}
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-night-900 placeholder:text-gray-400 outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100 dark:border-night-600 dark:bg-night-950 dark:text-white dark:placeholder:text-night-400 dark:focus:ring-night-700"
              />

            </div>

            {/* Email Address */}
            <div>

              <label
                htmlFor="donorEmail"
                className="mb-2 block text-sm font-semibold text-night-900 dark:text-night-100"
              >
                Email Address
              </label>

              <input
                id="donorEmail"
                type="email"
                name="donorEmail"
                value={formData.donorEmail}
                onChange={handleChange}
                required
                maxLength={150}
                autoComplete="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-night-900 placeholder:text-gray-400 outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100 dark:border-night-600 dark:bg-night-950 dark:text-white dark:placeholder:text-night-400 dark:focus:ring-night-700"
              />

            </div>

            {/* Mobile Number */}
            <div>

              <label
                htmlFor="donorPhone"
                className="mb-2 block text-sm font-semibold text-night-900 dark:text-night-100"
              >
                Mobile Number
              </label>

              <input
                id="donorPhone"
                type="tel"
                name="donorPhone"
                value={formData.donorPhone}
                onChange={handleChange}
                required
                maxLength={10}
                pattern="[0-9]{10}"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-night-900 placeholder:text-gray-400 outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100 dark:border-night-600 dark:bg-night-950 dark:text-white dark:placeholder:text-night-400 dark:focus:ring-night-700"
              />

            </div>

            {/* Quick Contribution Amounts */}
            <div>

              <label className="mb-3 block text-sm font-semibold text-night-900 dark:text-night-100">
                Select Contribution Amount
              </label>

              <div className="grid grid-cols-2 gap-3">

                {quickAmounts.map((amount) => {
                  const selected =
                    Number(formData.amount) === amount

                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleAmountSelect(amount)}
                      aria-pressed={selected}
                      className={`
                        rounded-xl border px-4 py-4 font-semibold
                        transition duration-200
                        ${
                          selected
                            ? 'border-saffron-600 bg-saffron-50 text-saffron-700 dark:border-saffron-400 dark:bg-night-800 dark:text-saffron-300'
                            : 'border-sand-300 bg-white text-night-900 hover:border-saffron-400 hover:bg-sand-50 dark:border-night-600 dark:bg-night-950 dark:text-night-100 dark:hover:border-saffron-500'
                        }
                      `}
                    >
                      ₹{amount}
                    </button>
                  )
                })}

              </div>

            </div>

            {/* Custom Contribution Amount */}
            <div>

              <label
                htmlFor="amount"
                className="mb-2 block text-sm font-semibold text-night-900 dark:text-night-100"
              >
                Custom Contribution Amount (₹)
              </label>

              <div className="relative">

                <IndianRupee className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted dark:text-night-300" />

                <input
                  id="amount"
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-sand-300 bg-white py-3 pr-4 pl-10 text-sm text-night-900 outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100 dark:border-night-600 dark:bg-night-950 dark:text-white dark:focus:ring-night-700"
                />

              </div>

            </div>

            {/* Support Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-saffron-600 px-6 py-4 font-semibold text-white shadow-soft transition duration-300 hover:bg-saffron-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              <Heart className="h-5 w-5" />

              {loading
                ? 'Processing...'
                : 'Support Kashi Tourism Portal'}

            </button>

            {/* Security Information */}
            <div className="flex items-center justify-center gap-2 text-xs text-muted dark:text-night-300">

              <ShieldCheck className="h-4 w-4 text-ganga-600 dark:text-ganga-400" />

              Secure payment powered by Razorpay

            </div>

          </form>

        </div>

      </div>

    </main>
  )
}


// import { useState } from 'react'

// import {
//     createDonationOrder,
//     verifyDonationPayment
// } from '@/services/donationService'
// import { toast } from 'sonner'

// const quickAmounts = [100, 500, 1000, 2000]

// // Load Razorpay Checkout SDK
// function loadRazorpayScript() {
//     return new Promise((resolve) => {

//         if (window.Razorpay) {
//             resolve(true)
//             return
//         }

//         const script = document.createElement('script')

//         script.src = 'https://checkout.razorpay.com/v1/checkout.js'

//         script.onload = () => resolve(true)
//         script.onerror = () => resolve(false)

//         document.body.appendChild(script)
//     })
// }

// export default function Donation() {

//     const [formData, setFormData] = useState({
//         donorName: '',
//         donorEmail: '',
//         donorPhone: '',
//         amount: 100,
//     })

//     const [loading, setLoading] = useState(false)

//     // Handle form inputs
//     const handleChange = (e) => {

//         const { name, value } = e.target

//         setFormData((prev) => ({
//             ...prev,
//             [name]: value,
//         }))
//     }

//     // Handle contribution
//     const handleDonate = async (e) => {

//         e.preventDefault()

//         try {

//             setLoading(true)

//             // 1. Load Razorpay SDK
//             const isLoaded = await loadRazorpayScript()

//             if (!isLoaded) {
//                 throw new Error('Razorpay SDK failed to load.')
//             }

//             // 2. Create order through backend
//             const order = await createDonationOrder({
//                 ...formData,
//                 amount: Number(formData.amount),
//             })

//             // 3. Razorpay Checkout options
//             const options = {

//                 key: order.razorpayKeyId,

//                 amount: order.amount,

//                 currency: order.currency,

//                 name: 'Kashi Tourism Portal',

//                 description: 'Voluntary contribution to support Kashi Tourism Portal',

//                 order_id: order.razorpayOrderId,

//                 prefill: {
//                     name: formData.donorName,
//                     email: formData.donorEmail,
//                     contact: formData.donorPhone,
//                 },

//                 theme: {
//                     color: '#ea580c',
//                 },

//                 // 4. Payment Success Handler
//                 handler: async function (response) {

//                     try {

//                         setLoading(true)

//                         console.log(
//                             'Razorpay Payment Response:',
//                             response
//                         )

//                         // 5. Verify payment through backend
//                         const verificationResponse =
//                             await verifyDonationPayment({

//                                 razorpay_order_id:
//                                     response.razorpay_order_id,

//                                 razorpay_payment_id:
//                                     response.razorpay_payment_id,

//                                 razorpay_signature:
//                                     response.razorpay_signature,

//                             })

//                         console.log(
//                             'Payment Verification:',
//                             verificationResponse
//                         )

//                         toast.success('Contribution Successful!', {
//                             description: 'Thank you! Your contribution has been verified successfully.',
//                             duration: 5000,
//                         })

//                     } catch (error) {

//                         console.error(
//                             'Payment Verification Error:',
//                             error
//                         )

//                         toast.error('Payment Verification Failed!', {
//                             description:
//                                 error.response?.data?.message ||
//                                 'Payment verification failed. Please contact support.',
//                             duration: 6000,
//                         })

//                     } finally {

//                         setLoading(false)

//                     }
//                 },

//                 // Checkout closed
//                 modal: {

//                     ondismiss: function () {

//                         console.log('Razorpay Checkout closed.')

//                         setLoading(false)
//                     },
//                 },
//             }

//             // 6. Open Razorpay Checkout
//             const razorpay = new window.Razorpay(options)

//             // Payment Failed Handler
//             razorpay.on('payment.failed', function (response) {

//                 toast.error('Payment Failed!', {
//                     description:
//                         response.error.description ||
//                         'Your payment could not be completed. Please try again.',
//                     duration: 5000,
//                 })

//                 setLoading(false)
//             })

//             razorpay.open()

//         } catch (error) {

//             console.error('Contribution Error:', error)

//             if (error.response?.status === 401) {

//                 toast.error('Sign In Required', {
//                     description: 'Please sign in first to support Kashi Tourism Portal.',
//                     duration: 5000,
//                 })

//             } else if (error.response?.status === 403) {

//                 toast.error('Access Denied', {
//                     description: 'You are not authorized to perform this action.',
//                     duration: 5000,
//                 })

//             } else {

//                 toast.error('Unable to Process Contribution', {
//                     description:
//                         error.response?.data?.message ||
//                         error.message ||
//                         'Something went wrong. Please try again.',
//                     duration: 5000,
//                 })
//             }

//         } finally {

//             setLoading(false)
//         }
//     }

//     return (

//         <div className="min-h-screen bg-gray-50 px-4 py-12">

//             <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">

//                 {/* Page Header */}
//                 <div className="mb-8 text-center">

//                     <h1 className="text-3xl font-bold text-gray-900">
//                         Support Kashi Tourism Portal
//                     </h1>

//                     <p className="mt-3 text-gray-600">
//                         Your voluntary contribution helps us cover server costs,
//                         maintain this platform, and keep this digital Kashi travel
//                         guide free for travelers.
//                     </p>

//                 </div>

//                 {/* Contribution Form */}
//                 <form
//                     onSubmit={handleDonate}
//                     className="space-y-5"
//                 >

//                     {/* Full Name */}
//                     <div>

//                         <label className="mb-2 block font-medium">
//                             Full Name
//                         </label>

//                         <input
//                             type="text"
//                             name="donorName"
//                             value={formData.donorName}
//                             onChange={handleChange}
//                             required
//                             maxLength={100}
//                             className="w-full rounded-lg border p-3"
//                             placeholder="Enter your name"
//                         />

//                     </div>

//                     {/* Email Address */}
//                     <div>

//                         <label className="mb-2 block font-medium">
//                             Email Address
//                         </label>

//                         <input
//                             type="email"
//                             name="donorEmail"
//                             value={formData.donorEmail}
//                             onChange={handleChange}
//                             required
//                             maxLength={150}
//                             className="w-full rounded-lg border p-3"
//                             placeholder="Enter your email"
//                         />

//                     </div>

//                     {/* Mobile Number */}
//                     <div>

//                         <label className="mb-2 block font-medium">
//                             Mobile Number
//                         </label>

//                         <input
//                             type="tel"
//                             name="donorPhone"
//                             value={formData.donorPhone}
//                             onChange={handleChange}
//                             required
//                             maxLength={10}
//                             pattern="[0-9]{10}"
//                             className="w-full rounded-lg border p-3"
//                             placeholder="10-digit mobile number"
//                         />

//                     </div>

//                     {/* Quick Contribution Amounts */}
//                     <div>

//                         <label className="mb-3 block font-medium">
//                             Select Contribution Amount
//                         </label>

//                         <div className="grid grid-cols-2 gap-3">

//                             {quickAmounts.map((amount) => (

//                                 <button
//                                     key={amount}
//                                     type="button"
//                                     onClick={() =>
//                                         setFormData((prev) => ({
//                                             ...prev,
//                                             amount,
//                                         }))
//                                     }
//                                     className={`rounded-lg border p-3 font-semibold transition ${
//                                         Number(formData.amount) === amount
//                                             ? 'border-orange-600 bg-orange-50 text-orange-700'
//                                             : 'border-gray-300 hover:border-orange-400'
//                                     }`}
//                                 >
//                                     ₹{amount}
//                                 </button>

//                             ))}

//                         </div>

//                     </div>

//                     {/* Custom Contribution Amount */}
//                     <div>

//                         <label className="mb-2 block font-medium">
//                             Custom Contribution Amount (₹)
//                         </label>

//                         <input
//                             type="number"
//                             name="amount"
//                             value={formData.amount}
//                             onChange={handleChange}
//                             min="1"
//                             step="0.01"
//                             required
//                             className="w-full rounded-lg border p-3"
//                         />

//                     </div>

//                     {/* Support Button */}
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full rounded-lg bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
//                     >
//                         {loading
//                             ? 'Processing...'
//                             : 'Support Now'}
//                     </button>

//                 </form>

//             </div>

//         </div>
//     )
// }
