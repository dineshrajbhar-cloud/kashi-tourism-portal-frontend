import { api } from './api'

export const adminService = {
  /** ADMIN only. The backend exposes a read-only paged user list. */
  listUsers: (params) => api.get('/admin/users', { params }).then((res) => res.data),
}
