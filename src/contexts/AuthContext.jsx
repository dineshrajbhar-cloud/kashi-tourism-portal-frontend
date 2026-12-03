import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { setApiHandlers } from '@/services/api'
import { authService } from '@/services/authService'
import { clearToken, getToken, getTokenExpiry, saveToken } from '@/utils/authStorage'
import { getErrorMessage, getStatus } from '@/utils/errors'
import { useToast } from '@/hooks/useToast'

export const AuthContext = createContext(null)

// setTimeout cannot wait longer than this (about 24.8 days)
const MAX_TIMER_MS = 2 ** 31 - 1

export function AuthProvider({ children }) {
  const toast = useToast()
  const [user, setUser] = useState(null)
  // 'loading' only while a stored token is being checked with the backend on startup
  const [status, setStatus] = useState(() => (getToken() ? 'loading' : 'anonymous'))

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
    setStatus('anonymous')
  }, [])

  const startSession = useCallback((auth) => {
    saveToken(auth.token, auth.expiresInSeconds)
    setUser(auth.user)
    setStatus('authenticated')
    return auth.user
  }, [])

  const login = useCallback(
    async (credentials) => startSession(await authService.login(credentials)),
    [startSession],
  )

  const register = useCallback(
    async (details) => startSession(await authService.register(details)),
    [startSession],
  )

  const refreshUser = useCallback(async () => {
    const current = await authService.me()
    setUser(current)
    return current
  }, [])

  // Let the Axios interceptor tell us about expired sessions and permission errors.
  useEffect(() => {
    setApiHandlers({
      onUnauthorized: () => {
        logout()
        toast.info('Your session has expired. Please sign in again.')
      },
      onForbidden: () => toast.error('You do not have permission to do that.'),
    })
  }, [logout, toast])

  // On startup, confirm the stored token with the backend. The role always comes from the server.
  useEffect(() => {
    if (!getToken()) return undefined
    let cancelled = false

    authService
      .me()
      .then((current) => {
        if (cancelled) return
        setUser(current)
        setStatus('authenticated')
      })
      .catch((error) => {
        if (cancelled) return
        if (getStatus(error) === 401) {
          logout()
        } else {
          setStatus('anonymous')
          toast.error(getErrorMessage(error, 'Could not verify your session.'))
        }
      })

    return () => {
      cancelled = true
    }
  }, [logout, toast])

  // Sign out automatically when the token's lifetime ends.
  useEffect(() => {
    if (status !== 'authenticated') return undefined
    const expiresAt = getTokenExpiry()
    if (!expiresAt) return undefined

    const delay = Math.min(Math.max(expiresAt - Date.now(), 0), MAX_TIMER_MS)
    const id = setTimeout(() => {
      logout()
      toast.info('Your session has expired. Please sign in again.')
    }, delay)
    return () => clearTimeout(id)
  }, [status, logout, toast])

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === 'authenticated',
      isAdmin: user?.role === 'ADMIN',
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, status, login, register, logout, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
