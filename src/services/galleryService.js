import { api } from './api'

export const galleryService = {
  list: (params) => api.get('/gallery', { params }).then((res) => res.data),

  create: (payload) => api.post('/gallery', payload).then((res) => res.data),

  upload: (formData) =>
    api.post('/gallery/upload', formData).then((res) => res.data),

  update: (id, payload) =>
    api.put(`/gallery/${id}`, payload).then((res) => res.data),

  remove: (id) => api.delete(`/gallery/${id}`),
}

// import { api } from './api'

// export const galleryService = {
//   list: (params) => api.get('/gallery', { params }).then((res) => res.data),
//   create: (payload) => api.post('/gallery', payload).then((res) => res.data),
//   update: (id, payload) => api.put(`/gallery/${id}`, payload).then((res) => res.data),
//   remove: (id) => api.delete(`/gallery/${id}`),
  
// }
