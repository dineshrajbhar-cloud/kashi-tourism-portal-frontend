import { api } from './api'

export const placeService = {
  /** params: { type, name, page, size, sort }. Pages start at 0 on the backend. */
  list: (params) => api.get('/places', { params }).then((res) => res.data),
  get: (id) => api.get(`/places/${id}`).then((res) => res.data),
  create: (payload) => api.post('/places', payload).then((res) => res.data),
  update: (id, payload) => api.put(`/places/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/places/${id}`),
}
