import { api } from '@/services/api';

// Get all bookings
export const getAllBookings = async (params = {}) => {
    const response = await api.get('/admin/bookings', { params });
    return response.data;
};

// Get booking statistics
export const getBookingStatistics = async () => {
    const response = await api.get('/admin/bookings/statistics');
    return response.data;
};

// Update booking status
export const updateBookingStatus = async (bookingId, status) => {
    const response = await api.patch(
        `/admin/bookings/${bookingId}/status`,
        { status }
    );
    return response.data;
};