import { api } from './api'

export const feedbackService = {
  send: (payload) => api.post('/feedback', payload).then((res) => res.data),
  /** ADMIN only. */
  list: (params) => api.get('/feedback', { params }).then((res) => res.data),
}
