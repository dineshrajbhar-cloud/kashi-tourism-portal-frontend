import { useContext } from 'react'
import { ToastContext } from '@/contexts/ToastContext'

/** Returns { success, error, info } functions that show a toast message. */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside <ToastProvider>')
  return context.toast
}
