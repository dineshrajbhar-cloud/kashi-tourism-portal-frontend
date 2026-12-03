import { api } from '@/services/api'

// Get all notifications
export const getMyNotifications = async () => {
    const response = await api.get('/notifications')
    return response.data
}

// Get unread notifications
export const getUnreadNotifications = async () => {
    const response = await api.get('/notifications/unread')
    return response.data
}

// Get unread notification count
export const getUnreadNotificationCount = async () => {
    const response = await api.get('/notifications/unread/count')
    return response.data
}

// Mark notification as read
export const markNotificationAsRead = async (notificationId) => {
    const response = await api.patch(
        `/notifications/${notificationId}/read`
    )
    return response.data
}

// Mark all notifications as read
export const markAllNotificationsAsRead = async () => {
    const response = await api.patch('/notifications/read-all')
    return response.data
}

// Delete notification
export const deleteNotification = async (notificationId) => {
    const response = await api.delete(
        `/notifications/${notificationId}`
    )
    return response.data
}

// Delete all notifications
export const deleteAllNotifications = async () => {
    const response = await api.delete('/notifications')
    return response.data
}