import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'

/** Returns a function that signs the person out and takes them to the home page. */
export function useSignOut() {
  const { logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  return useCallback(() => {
    navigate('/')
    // Sign out after the navigation has been handled. Doing both at once would let the route guard
    // of the page being left see an anonymous user first and redirect to the login page instead.
    setTimeout(() => {
      logout()
      toast.success('You have been signed out.')
    }, 0)
  }, [logout, toast, navigate])
}
