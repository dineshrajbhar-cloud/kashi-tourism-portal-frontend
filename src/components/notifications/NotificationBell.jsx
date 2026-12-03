import { useEffect, useRef, useState } from 'react'
import {
Bell,
CheckCheck,
Loader2,
Trash2,
X,
AlertTriangle,
} from 'lucide-react'
import { toast } from 'sonner'

import {
getMyNotifications,
getUnreadNotificationCount,
markNotificationAsRead,
markAllNotificationsAsRead,
deleteNotification,
deleteAllNotifications,
} from '@/services/notificationService'

import { useAuth } from '@/hooks/useAuth'

export default function NotificationBell() {

const { isAuthenticated } = useAuth()

const [open, setOpen] = useState(false)
const [notifications, setNotifications] = useState([])
const [unreadCount, setUnreadCount] = useState(0)
const [loading, setLoading] = useState(false)
const [deletingId, setDeletingId] = useState(null)
const [deletingAll, setDeletingAll] = useState(false)

// Custom confirmation modal state
const [confirmAction, setConfirmAction] = useState(null)

const menuRef = useRef(null)

// Fetch unread count
const fetchUnreadCount = async () => {
    try {
        const count = await getUnreadNotificationCount()
        setUnreadCount(count)
    } catch (error) {
        console.error('Unable to fetch unread count:', error)
    }
}

// Fetch all notifications
const fetchNotifications = async () => {
    try {
        setLoading(true)

        const data = await getMyNotifications()
        setNotifications(data)

        await fetchUnreadCount()

    } catch (error) {
        console.error('Unable to fetch notifications:', error)
        toast.error('Unable to load notifications')
    } finally {
        setLoading(false)
    }
}

// Initial fetch and periodic unread count refresh
useEffect(() => {

    if (!isAuthenticated) {
        setUnreadCount(0)
        setNotifications([])
        return
    }

    fetchUnreadCount()

    const interval = setInterval(fetchUnreadCount, 30000)

    return () => clearInterval(interval)

}, [isAuthenticated])

// Close dropdown on outside click
useEffect(() => {

    const handleClickOutside = (event) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target)
        ) {
            setOpen(false)
        }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
        document.removeEventListener('mousedown', handleClickOutside)
    }

}, [])

// Toggle dropdown
const handleToggle = async () => {

    const nextOpen = !open

    setOpen(nextOpen)

    if (nextOpen) {
        await fetchNotifications()
    }
}

// Mark single notification as read
const handleMarkAsRead = async (notificationId) => {

    try {
        await markNotificationAsRead(notificationId)

        setNotifications((previous) =>
            previous.map((notification) =>
                notification.id === notificationId
                    ? { ...notification, read: true }
                    : notification
            )
        )

        await fetchUnreadCount()

    } catch (error) {
        toast.error('Unable to mark notification as read')
    }
}

// Mark all notifications as read
const handleMarkAllAsRead = async () => {

    try {
        await markAllNotificationsAsRead()

        setNotifications((previous) =>
            previous.map((notification) => ({
                ...notification,
                read: true,
            }))
        )

        setUnreadCount(0)

        toast.success('All notifications marked as read')

    } catch (error) {
        toast.error('Unable to update notifications')
    }
}

// Open individual delete confirmation
const handleDeleteNotification = (notificationId) => {
    setConfirmAction({
        type: 'single',
        id: notificationId,
    })
}

// Open delete all confirmation
const handleDeleteAll = () => {
    setConfirmAction({
        type: 'all',
    })
}

// Confirm and execute deletion
const handleConfirmDelete = async () => {

    if (!confirmAction) return

    try {

        if (confirmAction.type === 'single') {

            const notificationId = confirmAction.id

            setDeletingId(notificationId)

            await deleteNotification(notificationId)

            setNotifications((previous) =>
                previous.filter(
                    (notification) => notification.id !== notificationId
                )
            )

            await fetchUnreadCount()

            toast.success('Notification deleted successfully')

        } else {

            setDeletingAll(true)

            await deleteAllNotifications()

            setNotifications([])
            setUnreadCount(0)

            toast.success('All notifications deleted successfully')
        }

        setConfirmAction(null)

    } catch (error) {

        toast.error(
            confirmAction.type === 'single'
                ? 'Unable to delete notification'
                : 'Unable to delete notifications'
        )

    } finally {

        setDeletingId(null)
        setDeletingAll(false)

    }
}

if (!isAuthenticated) return null

const isDeleting =
    deletingId !== null || deletingAll

return (
    <div className="relative" ref={menuRef}>

        {/* Notification Bell */}
        <button
            type="button"
            onClick={handleToggle}
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={open}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-night-800 transition hover:bg-night-50"
        >
            <Bell className="h-5 w-5" />

            {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                    {unreadCount > 99 ? '99+' : unreadCount}
                </span>
            )}
        </button>

        {/* Notification Dropdown */}
        {open && (
            <div className="fixed right-4 top-20 z-[60] w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-sand-200 sm:absolute sm:right-0 sm:top-auto sm:z-50 sm:mt-3 sm:w-96">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-sand-200 px-4 py-3">

                    <div>
                        <h3 className="font-semibold text-night-900">
                            Notifications
                        </h3>

                        <p className="text-xs text-muted">
                            {unreadCount} unread notifications
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        {unreadCount > 0 && (
                            <button
                                type="button"
                                onClick={handleMarkAllAsRead}
                                className="flex items-center gap-1 text-xs font-semibold text-saffron-700 hover:text-saffron-800"
                            >
                                <CheckCheck className="h-4 w-4" />
                                Mark all read
                            </button>
                        )}

                        {notifications.length > 0 && (
                            <button
                                type="button"
                                onClick={handleDeleteAll}
                                disabled={isDeleting}
                                title="Delete all notifications"
                                className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
                            >
                                <Trash2 className="h-4 w-4" />
                                Clear all
                            </button>
                        )}

                    </div>
                </div>

                {/* Notification List */}
                <div className="max-h-96 overflow-y-auto">

                    {loading ? (

                        <div className="flex items-center justify-center py-10">
                            <Loader2 className="h-6 w-6 animate-spin text-saffron-600" />
                        </div>

                    ) : notifications.length === 0 ? (

                        <div className="px-4 py-10 text-center">

                            <Bell className="mx-auto mb-3 h-8 w-8 text-gray-300" />

                            <p className="font-medium text-night-800">
                                No notifications
                            </p>

                            <p className="mt-1 text-sm text-muted">
                                You're all caught up!
                            </p>

                        </div>

                    ) : (

                        notifications.slice(0, 10).map((notification) => (

                            <div
                                key={notification.id}
                                className={`border-b border-sand-100 px-4 py-3 transition hover:bg-sand-50 ${
                                    !notification.read ? 'bg-orange-50/50' : ''
                                }`}
                            >

                                <div className="flex items-start gap-3">

                                    <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                                        notification.read
                                            ? 'bg-gray-300'
                                            : 'bg-orange-500'
                                    }`} />

                                    <div className="min-w-0 flex-1">

                                        <p className="text-sm font-semibold text-night-900">
                                            {notification.title}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            {notification.message}
                                        </p>

                                        <p className="mt-2 text-xs text-muted">
                                            {new Date(notification.createdAt).toLocaleString()}
                                        </p>

                                        <div className="mt-2 flex items-center gap-4">

                                            {!notification.read && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleMarkAsRead(notification.id)}
                                                    className="text-xs font-semibold text-saffron-700 hover:underline"
                                                >
                                                    Mark as read
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteNotification(notification.id)}
                                                disabled={isDeleting}
                                                className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                                Delete
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))

                    )}
                </div>
            </div>
        )}

        {/* Custom Delete Confirmation Modal */}
        {confirmAction && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="delete-modal-title"
                    className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
                >

                    <div className="mb-4 flex items-center justify-between">

                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50">
                            <AlertTriangle className="h-5 w-5 text-red-600" />
                        </div>

                        <button
                            type="button"
                            onClick={() => setConfirmAction(null)}
                            disabled={isDeleting}
                            aria-label="Close dialog"
                            className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                        >
                            <X className="h-5 w-5" />
                        </button>

                    </div>

                    <h3
                        id="delete-modal-title"
                        className="text-lg font-bold text-night-900"
                    >
                        {confirmAction.type === 'all'
                            ? 'Delete all notifications?'
                            : 'Delete notification?'}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {confirmAction.type === 'all'
                            ? 'Are you sure you want to delete all your notifications? This action cannot be undone.'
                            : 'Are you sure you want to delete this notification? This action cannot be undone.'}
                    </p>

                    <div className="mt-6 flex items-center justify-end gap-3">

                        <button
                            type="button"
                            onClick={() => setConfirmAction(null)}
                            disabled={isDeleting}
                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleConfirmDelete}
                            disabled={isDeleting}
                            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isDeleting && (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            )}

                            Delete
                        </button>

                    </div>

                </div>
            </div>
        )}

    </div>
)

}
