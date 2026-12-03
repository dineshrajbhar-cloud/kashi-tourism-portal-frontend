import axios from 'axios'
import { getToken } from '@/utils/authStorage'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

/** The single Axios instance used by every service. */
export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
})

// AuthContext registers these so the interceptor can react without importing React code.
let handlers = { onUnauthorized: () => {}, onForbidden: () => {} }
export function setApiHandlers(next) {
  handlers = { ...handlers, ...next }
}

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

const AUTH_ATTEMPT_PATHS = ['/auth/login', '/auth/register']

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url = error.config?.url ?? ''
    const isAuthAttempt = AUTH_ATTEMPT_PATHS.some((path) => url.startsWith(path))

    // A 401 on a request that carried a token means the token is expired or no longer valid.
    if (status === 401 && !isAuthAttempt && getToken()) handlers.onUnauthorized(error)
    if (status === 403) handlers.onForbidden(error)

    return Promise.reject(error)
  },
)
