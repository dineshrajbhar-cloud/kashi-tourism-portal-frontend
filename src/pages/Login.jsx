import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthShell from '@/components/AuthShell'
import FormAlert from '@/components/FormAlert'
import Button from '@/components/ui/Button'
import { PasswordField, TextField } from '@/components/ui/fields'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from '@/hooks/useForm'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { getErrorMessage, getFieldErrors } from '@/utils/errors'
import { validateLogin } from '@/utils/validators'

export default function Login() {
  usePageTitle('Sign in')
  const { login, isAuthenticated, isAdmin } = useAuth()
  const toast = useToast()
  const location = useLocation()
  const form = useForm({ initialValues: { email: '', password: '' }, validate: validateLogin })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  // Where the person was heading before being asked to sign in
  const from = location.state?.from
  const destination = from ? `${from.pathname}${from.search ?? ''}` : isAdmin ? '/admin' : '/dashboard'
  if (isAuthenticated) return <Navigate to={destination} replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!form.runValidation()) return

    setSubmitting(true)
    try {
      const user = await login({ email: form.values.email.trim(), password: form.values.password })
      toast.success(`Welcome back, ${user.name}.`)
    } catch (error) {
      form.setServerErrors(getFieldErrors(error))
      setFormError(getErrorMessage(error, 'Could not sign you in.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your Kashi account."
      footer={
        <>
          New here?{' '}
          <Link to="/register" className="font-semibold text-saffron-700 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormAlert message={formError} />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.values.email}
          onChange={form.handleChange}
          error={form.errors.email}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          required
          value={form.values.password}
          onChange={form.handleChange}
          error={form.errors.password}
        />
        <Button type="submit" size="lg" className="w-full" loading={submitting}>
          Sign in
        </Button>
      </form>
    </AuthShell>
  )
}
