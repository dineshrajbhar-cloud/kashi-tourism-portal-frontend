import { useCallback, useEffect, useMemo, useState } from 'react'

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    PieChart,
    Pie,
    Cell,
} from 'recharts'

import {
    Search,
    RefreshCw,
    IndianRupee,
    HandCoins,
    CheckCircle2,
    Clock3,
    TrendingUp,
    Download,
} from 'lucide-react'

import { getAllDonations } from '@/services/donationService'

const STATUS_COLORS = {
    SUCCESS: '#16a34a',
    CREATED: '#f59e0b',
    FAILED: '#dc2626',
}

const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2,
    }).format(amount || 0)

const formatDate = (date) =>
    new Date(date).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })

export default function AdminDonations() {

    const [donations, setDonations] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedDonation, setSelectedDonation] = useState(null)
    const [dateFilter, setDateFilter] = useState('ALL')
    const [customStartDate, setCustomStartDate] = useState('')
    const [customEndDate, setCustomEndDate] = useState('')

    const pageSize = 6

    // Fetch donations
    const fetchDonations = useCallback(async () => {

        try {

            setLoading(true)
            setError('')

            const data = await getAllDonations()

            setDonations(data)

        } catch (err) {

            console.error('Donation fetch error:', err)

            setError(
                err.response?.data?.message ||
                'Unable to load donation records.'
            )

        } finally {

            setLoading(false)

        }

    }, [])

    useEffect(() => {
        fetchDonations()
    }, [fetchDonations])

    // Search and filter donations
    const filteredDonations = useMemo(() => {
        const query = search.trim().toLowerCase()
        const now = new Date()

        return donations.filter((donation) => {
            const matchesSearch =
                donation.donorName?.toLowerCase().includes(query) ||
                donation.donorEmail?.toLowerCase().includes(query) ||
                donation.razorpayPaymentId?.toLowerCase().includes(query) ||
                donation.razorpayOrderId?.toLowerCase().includes(query)

            const matchesStatus =
                statusFilter === 'ALL' || donation.paymentStatus === statusFilter

            const donationDate = new Date(donation.createdAt)
            let matchesDate = true

            if (dateFilter === 'TODAY') {
                matchesDate = donationDate.toDateString() === now.toDateString()
            } else if (dateFilter === 'LAST_7_DAYS') {
                const start = new Date(now)
                start.setDate(now.getDate() - 6)
                start.setHours(0, 0, 0, 0)
                matchesDate = donationDate >= start && donationDate <= now
            } else if (dateFilter === 'LAST_30_DAYS') {
                const start = new Date(now)
                start.setDate(now.getDate() - 29)
                start.setHours(0, 0, 0, 0)
                matchesDate = donationDate >= start && donationDate <= now
            } else if (dateFilter === 'THIS_MONTH') {
                matchesDate =
                    donationDate.getMonth() === now.getMonth() &&
                    donationDate.getFullYear() === now.getFullYear()
            } else if (dateFilter === 'CUSTOM') {
                const start = customStartDate
                    ? new Date(`${customStartDate}T00:00:00`)
                    : null
                const end = customEndDate
                    ? new Date(`${customEndDate}T23:59:59.999`)
                    : null
                matchesDate =
                    (!start || donationDate >= start) &&
                    (!end || donationDate <= end)
            }

            return matchesSearch && matchesStatus && matchesDate
        })
    }, [
        donations,
        search,
        statusFilter,
        dateFilter,
        customStartDate,
        customEndDate,
    ])

    // Analytics use the currently filtered records
    const stats = useMemo(() => {
        const successful = filteredDonations.filter(
            (donation) => donation.paymentStatus === 'SUCCESS'
        )
        const pending = filteredDonations.filter(
            (donation) => donation.paymentStatus === 'CREATED'
        )
        const failed = filteredDonations.filter(
            (donation) => donation.paymentStatus === 'FAILED'
        )
        const collected = successful.reduce(
            (sum, donation) => sum + Number(donation.amount || 0),
            0
        )

        return {
            total: filteredDonations.length,
            successful: successful.length,
            pending: pending.length,
            failed: failed.length,
            collected,
        }
    }, [filteredDonations])

    // Successful donation trend chart
    const trendData = useMemo(() => {
        const grouped = {}

        filteredDonations.forEach((donation) => {
            if (donation.paymentStatus !== 'SUCCESS') return

            const date = new Date(donation.createdAt)
            const key = date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            })
            grouped[key] = (grouped[key] || 0) + Number(donation.amount || 0)
        })

        return Object.entries(grouped).map(([date, amount]) => ({
            date,
            amount,
        }))
    }, [filteredDonations])

    const statusData = [
        { name: 'Successful', value: stats.successful },
        { name: 'Pending', value: stats.pending },
        { name: 'Failed', value: stats.failed },
    ]

    // Pagination
    const totalPages = Math.ceil(
        filteredDonations.length / pageSize
    )

    const paginatedDonations = filteredDonations.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    )

    const handleSearch = (value) => {
        setSearch(value)
        setCurrentPage(1)
    }

    const handleStatusChange = (value) => {
        setStatusFilter(value)
        setCurrentPage(1)
    }


    // Export donations to CSV
    const handleExportCsv = () => {

        if (filteredDonations.length === 0) {
            alert('No donation records available to export.')
            return
        }

        const headers = [
            'Donation ID',
            'Donor Name',
            'Donor Email',
            'Donor Phone',
            'Amount',
            'Currency',
            'Payment Status',
            'Razorpay Order ID',
            'Razorpay Payment ID',
            'Donation Date',
        ]

        const escapeCsv = (value) => {
            const safeValue = String(value ?? '')
            return `"${safeValue.replace(/"/g, '""')}"`
        }

        const rows = filteredDonations.map((donation) => [
            donation.donationId,
            donation.donorName,
            donation.donorEmail,
            donation.donorPhone ? `\t${donation.donorPhone}` : '',
            donation.amount,
            donation.currency,
            donation.paymentStatus,
            donation.razorpayOrderId,
            donation.razorpayPaymentId,
            donation.createdAt,
            ])

        const csvContent = [
            headers.map(escapeCsv).join(','),
            ...rows.map((row) => row.map(escapeCsv).join(','))
        ].join('\r\n')

        // BOM helps Microsoft Excel display UTF-8 correctly
        const blob = new Blob(
            ['\uFEFF', csvContent],
            { type: 'text/csv;charset=utf-8;' }
        )

        const url = URL.createObjectURL(blob)

        const link = document.createElement('a')
        link.href = url
        link.download = `kashi-donations-${new Date().toISOString().slice(0, 10)}.csv`

        document.body.appendChild(link)
        link.click()
        link.remove()

        URL.revokeObjectURL(url)
    }


    // Stat Card
    const StatCard = ({
        title,
        value,
        icon: Icon,
        description,
        iconStyle,
    }) => (

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        {value}
                    </h2>
                </div>

                <div className={`rounded-xl p-3 ${iconStyle}`}>
                    <Icon size={23} />
                </div>

            </div>

            <p className="mt-4 text-xs text-gray-500">
                {description}
            </p>

        </div>
    )

    return (

        <div className="space-y-8">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                <div>

                    <div className="flex items-center gap-2">

                        <HandCoins className="text-orange-600" size={26} />

                        <h1 className="text-2xl font-bold text-gray-900">
                            Donation Management
                        </h1>

                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                        Monitor contributions and manage payment transactions.
                    </p>

                </div>

                <button
                    onClick={fetchDonations}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-orange-700 disabled:opacity-50"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? 'animate-spin' : ''}
                    />

                    Refresh Data
                </button>

            </div>

            {/* Error */}
            {error && (

                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>

            )}

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                    title="Total Donations"
                    value={stats.total}
                    icon={HandCoins}
                    description="All donation orders"
                    iconStyle="bg-orange-50 text-orange-600"
                />

                <StatCard
                    title="Total Collected"
                    value={formatCurrency(stats.collected)}
                    icon={IndianRupee}
                    description="Verified successful payments"
                    iconStyle="bg-green-50 text-green-600"
                />

                <StatCard
                    title="Successful"
                    value={stats.successful}
                    icon={CheckCircle2}
                    description="Verified transactions"
                    iconStyle="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="Pending"
                    value={stats.pending}
                    icon={Clock3}
                    description="Awaiting payment verification"
                    iconStyle="bg-amber-50 text-amber-600"
                />

            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Donation Trends */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">

                    <div className="mb-6">

                        <h2 className="text-lg font-bold text-gray-900">
                            Donation Trends
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Successful donation amount over time
                        </p>

                    </div>

                    <div className="h-72">

                        {loading ? (

                            <div className="flex h-full items-center justify-center text-gray-400">
                                Loading chart...
                            </div>

                        ) : trendData.length === 0 ? (

                            <div className="flex h-full items-center justify-center text-gray-400">
                                No successful donations yet.
                            </div>

                        ) : (

                            <ResponsiveContainer width="100%" height="100%">

                                <AreaChart data={trendData}>

                                    <defs>
                                        <linearGradient
                                            id="donationGradient"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#f97316"
                                                stopOpacity={0.25}
                                            />

                                            <stop
                                                offset="95%"
                                                stopColor="#f97316"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#eeeeee"
                                    />

                                    <XAxis
                                        dataKey="date"
                                        tick={{ fontSize: 12 }}
                                    />

                                    <YAxis
                                        tick={{ fontSize: 12 }}
                                        tickFormatter={(value) => `₹${value}`}
                                    />

                                    <Tooltip
                                        formatter={(value) => [
                                            formatCurrency(value),
                                            'Collected',
                                        ]}
                                    />

                                    <Area
                                        type="monotone"
                                        dataKey="amount"
                                        stroke="#ea580c"
                                        strokeWidth={3}
                                        fill="url(#donationGradient)"
                                    />

                                </AreaChart>

                            </ResponsiveContainer>

                        )}

                    </div>

                </div>

                {/* Payment Distribution */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                    <h2 className="text-lg font-bold text-gray-900">
                        Payment Distribution
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Transaction status breakdown
                    </p>

                    <div className="relative mt-4 h-64">

                        {loading ? (

                            <div className="flex h-full items-center justify-center text-gray-400">
                                Loading chart...
                            </div>

                        ) : filteredDonations.length === 0 ? (

                            <div className="flex h-full items-center justify-center text-gray-400">
                                No donation data.
                            </div>

                        ) : (

                            <ResponsiveContainer width="100%" height="100%">

                                <PieChart>

                                    <Pie
                                        data={statusData}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={65}
                                        outerRadius={95}
                                        paddingAngle={5}
                                    >

                                        {statusData.map((entry) => (

                                            <Cell
                                                key={entry.name}
                                                fill={
                                                    entry.name === 'Successful'
                                                        ? STATUS_COLORS.SUCCESS
                                                        : entry.name === 'Pending'
                                                            ? STATUS_COLORS.CREATED
                                                            : STATUS_COLORS.FAILED
                                                }
                                            />

                                        ))}

                                    </Pie>

                                    <Tooltip />

                                </PieChart>

                            </ResponsiveContainer>

                        )}

                        {!loading && filteredDonations.length > 0 && (

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

                                <span className="text-3xl font-bold text-gray-900">
                                    {stats.total}
                                </span>

                                <span className="text-xs text-gray-500">
                                    Transactions
                                </span>

                            </div>

                        )}

                    </div>

                    <div className="space-y-3">

                        {statusData.map((item, index) => (

                            <div
                                key={item.name}
                                className="flex items-center justify-between text-sm"
                            >

                                <div className="flex items-center gap-2">

                                    <span
                                        className="h-3 w-3 rounded-full"
                                        style={{
                                            backgroundColor:
                                                Object.values(STATUS_COLORS)[index],
                                        }}
                                    />

                                    <span className="text-gray-600">
                                        {item.name}
                                    </span>

                                </div>

                                <span className="font-semibold text-gray-900">
                                    {item.value}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

            {/* Transactions */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-6 lg:flex-row lg:items-center">

                    <div>

                        <h2 className="text-lg font-bold text-gray-900">
                            Donation Transactions
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Complete history of donor contributions
                        </p>

                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <button
                            onClick={handleExportCsv}
                            disabled={filteredDonations.length === 0}
                            className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Download size={17} />
                            Export CSV
                        </button>

                        <div className="relative">

                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search donor or payment..."
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 sm:w-64"
                            />

                        </div>

                        <select
                            value={dateFilter}
                            onChange={(e) => {
                                setDateFilter(e.target.value)
                                setCurrentPage(1)
                            }}
                            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400"
                        >
                            <option value="ALL">All Time</option>
                            <option value="TODAY">Today</option>
                            <option value="LAST_7_DAYS">Last 7 Days</option>
                            <option value="LAST_30_DAYS">Last 30 Days</option>
                            <option value="THIS_MONTH">This Month</option>
                            <option value="CUSTOM">Custom Range</option>
                        </select>

                        <select
                            value={statusFilter}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400"
                        >
                            <option value="ALL">All Status</option>
                            <option value="SUCCESS">Success</option>
                            <option value="CREATED">Pending</option>
                            <option value="FAILED">Failed</option>
                        </select>

                        {dateFilter === 'CUSTOM' && (
                            <>
                                <input
                                    type="date"
                                    aria-label="Start date"
                                    value={customStartDate}
                                    max={customEndDate || undefined}
                                    onChange={(e) => {
                                        setCustomStartDate(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
                                />
                                <input
                                    type="date"
                                    aria-label="End date"
                                    value={customEndDate}
                                    min={customStartDate || undefined}
                                    onChange={(e) => {
                                        setCustomEndDate(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
                                />
                            </>
                        )}


                    </div>

                    {/* ==================================================== */}

                    

                    {/* ==================================================== */}

                </div>

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1050px] text-left">

                        <thead className="bg-gray-50">

                            <tr className="text-xs uppercase tracking-wider text-gray-500">

                                <th className="px-6 py-4">Donor</th>

                                <th className="px-6 py-4">Amount</th>

                                <th className="px-6 py-4">Payment ID</th>

                                <th className="px-6 py-4">Order ID</th>

                                <th className="px-6 py-4">Status</th>

                                <th className="px-6 py-4">Date</th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="py-12 text-center text-gray-400"
                                    >
                                        Loading donation records...
                                    </td>
                                </tr>

                            ) : paginatedDonations.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="py-12 text-center text-gray-400"
                                    >
                                        No donation records found.
                                    </td>
                                </tr>

                            ) : (

                                paginatedDonations.map((donation) => (

                                    <tr
                                        key={donation.donationId}
                                        onClick={() => setSelectedDonation(donation)}
                                        className="cursor-pointer transition hover:bg-orange-50/50"
                                        title="View donation details"
                                    >

                                        <td className="px-6 py-4">

                                            <p className="font-semibold text-gray-900">
                                                {donation.donorName}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {donation.donorEmail}
                                            </p>

                                        </td>

                                        <td className="px-6 py-4 font-semibold text-gray-900">
                                            {formatCurrency(donation.amount)}
                                        </td>

                                        <td className="px-6 py-4 text-xs text-gray-600">
                                            {donation.razorpayPaymentId || '—'}
                                        </td>

                                        <td className="px-6 py-4 text-xs text-gray-600">
                                            {donation.razorpayOrderId}
                                        </td>

                                        <td className="px-6 py-4">

                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                                    donation.paymentStatus === 'SUCCESS'
                                                        ? 'bg-green-100 text-green-700'
                                                        : donation.paymentStatus === 'CREATED'
                                                            ? 'bg-amber-100 text-amber-700'
                                                            : 'bg-red-100 text-red-700'
                                                }`}
                                            >
                                                {donation.paymentStatus}
                                            </span>

                                        </td>

                                        <td className="px-6 py-4 text-xs text-gray-500">
                                            {formatDate(donation.createdAt)}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Pagination */}
                <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center">

                    <p className="text-sm text-gray-500">

                        Showing{' '}

                        {filteredDonations.length === 0
                            ? 0
                            : (currentPage - 1) * pageSize + 1}

                        {' '}to{' '}

                        {Math.min(
                            currentPage * pageSize,
                            filteredDonations.length
                        )}

                        {' '}of {filteredDonations.length} records

                    </p>

                    <div className="flex items-center gap-2">

                        <button
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => page - 1)
                            }
                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="px-3 text-sm font-medium text-gray-700">
                            {currentPage} / {Math.max(totalPages, 1)}
                        </span>

                        <button
                            disabled={currentPage >= totalPages}
                            onClick={() =>
                                setCurrentPage((page) => page + 1)
                            }
                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>

                </div>

            </div>

            {/* Footer */}
            <div className="flex items-center gap-2 pb-4 text-xs text-gray-400">

                <TrendingUp size={15} />

                Donation analytics are calculated from available transaction records.

            </div>
            
            {/* ================================================= */}


             {/* Donation Details Modal */}
                {selectedDonation && (

                    <div
                        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm sm:items-center"
                        onClick={() => setSelectedDonation(null)}
                    >

                        <div
                            className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >

                            {/* Modal Header */}
                            <div className="flex items-center justify-between border-b p-6">

                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Donation Details
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Transaction #{selectedDonation.donationId}
                                    </p>
                                </div>

                                <button
                                    onClick={() => setSelectedDonation(null)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                    aria-label="Close modal"
                                >
                                    ✕
                                </button>

                            </div>

                            {/* Amount Summary */}
                            <div className="bg-orange-50 p-6">

                                <p className="text-sm font-medium text-orange-700">
                                    Donation Amount
                                </p>

                                <h3 className="mt-2 text-3xl font-bold text-gray-900">
                                    {formatCurrency(selectedDonation.amount)}
                                </h3>

                                <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                    selectedDonation.paymentStatus === 'SUCCESS'
                                        ? 'bg-green-100 text-green-700'
                                        : selectedDonation.paymentStatus === 'CREATED'
                                            ? 'bg-amber-100 text-amber-700'
                                            : 'bg-red-100 text-red-700'
                                }`}>
                                    {selectedDonation.paymentStatus}
                                </span>

                            </div>

                            {/* Details */}
                            <div className="space-y-5 p-6">

                                <div>
                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Donor Information
                                    </h3>

                                    <div className="space-y-2 text-sm">

                                        <p>
                                            <span className="text-gray-500">Name: </span>
                                            {selectedDonation.donorName}
                                        </p>

                                        <p>
                                            <span className="text-gray-500">Email: </span>
                                            {selectedDonation.donorEmail}
                                        </p>

                                        <p>
                                            <span className="text-gray-500">Phone: </span>
                                            {selectedDonation.donorPhone}
                                        </p>

                                    </div>
                                </div>

                                <div className="border-t pt-5">

                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Payment Information
                                    </h3>

                                    <div className="space-y-3 text-sm">

                                        <div>
                                            <p className="text-gray-500">Razorpay Order ID</p>
                                            <p className="mt-1 break-all font-medium text-gray-800">
                                                {selectedDonation.razorpayOrderId || 'Not available'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-gray-500">Razorpay Payment ID</p>
                                            <p className="mt-1 break-all font-medium text-gray-800">
                                                {selectedDonation.razorpayPaymentId || 'Not available'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-gray-500">Donation Date</p>
                                            <p className="mt-1 font-medium text-gray-800">
                                                {formatDate(selectedDonation.createdAt)}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* Footer */}
                            <div className="flex justify-end border-t bg-gray-50 p-5">

                                <button
                                    onClick={() => setSelectedDonation(null)}
                                    className="rounded-xl bg-orange-600 px-5 py-2.5 font-medium text-white transition hover:bg-orange-700"
                                >
                                    Close
                                </button>

                            </div>

                        </div>

                    </div>

                )}

            {/* ================================================= */}
            

        </div>

    )
}

