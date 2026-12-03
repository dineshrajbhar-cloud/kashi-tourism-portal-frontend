import { createContext, useCallback, useMemo, useRef, useState } from 'react'
import Toaster from '@/components/ui/Toaster'

export const ToastContext = createContext(null)

const MAX_TOASTS = 4
const DISMISS_AFTER_MS = 5000

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((item) => item.id !== id))
  }, [])

  const push = useCallback(
    (type, message) => {
      const id = nextId.current
      nextId.current += 1
      setToasts((list) => [...list.slice(-(MAX_TOASTS - 1)), { id, type, message }])
      setTimeout(() => dismiss(id), DISMISS_AFTER_MS)
    },
    [dismiss],
  )

  const toast = useMemo(
    () => ({
      success: (message) => push('success', message),
      error: (message) => push('error', message),
      info: (message) => push('info', message),
    }),
    [push],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}
