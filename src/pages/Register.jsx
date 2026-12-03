import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import AuthShell from '@/components/AuthShell'
import FormAlert from '@/components/FormAlert'
import Button from '@/components/ui/Button'
import { PasswordField, SelectField, TextField } from '@/components/ui/fields'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from '@/hooks/useForm'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { getErrorMessage, getFieldErrors, getStatus } from '@/utils/errors'
import { GENDERS, validateRegister } from '@/utils/validators'

// const INITIAL_VALUES = { name: '', email: '', password: '', confirmPassword: '', city: '', gender: '' }
const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  city: '',
  gender: ''
}

export default function Register() {
  usePageTitle('Create account')
  const { register, isAuthenticated } = useAuth()
  const toast = useToast()
  const form = useForm({ initialValues: INITIAL_VALUES, validate: validateRegister })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!form.runValidation()) return

    const { name, email, phone, password, city, gender } = form.values
    setSubmitting(true)
    try {
      // Registration always creates a USER account; the backend ignores any role.
      const user = await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        password,
        city: city.trim() || null,
        gender: gender || null,
      })
      toast.success(`Welcome to Kashi, ${user.name}. Your account is ready.`)
    } catch (error) {
      if (getStatus(error) === 409) {
        form.setServerErrors({ email: getErrorMessage(error) })
      } else {
        form.setServerErrors(getFieldErrors(error))
        setFormError(getErrorMessage(error, 'Could not create your account.'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  const { values, errors, handleChange } = form

  return (
    <AuthShell
      title="Create your account"
      subtitle="It only takes a minute. You will be signed in straight away."
      footer={
        <>
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-saffron-700 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormAlert message={formError} />
        <TextField label="Full name" name="name" autoComplete="name" required value={values.name} onChange={handleChange} error={errors.name} />
        <TextField label="Email" name="email" type="email" autoComplete="email" required value={values.email} onChange={handleChange} error={errors.email} />
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Mobile number <span className="text-red-500">*</span>
          </label>

          <div className="flex">
            <span className="flex items-center rounded-l-xl border border-r-0 px-4">
              +91
            </span>

            <input
              type="text"
              name="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="9876543210"
              required
              value={values.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 10)
                handleChange({
                  ...e,
                  target: { name: 'phone', value }
                })
              }}
              className="w-full rounded-r-xl border px-4 py-3"
            />
          </div>

          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
        </div>
        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          required
          hint="8 to 72 characters."
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          required
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="City" name="city" autoComplete="address-level2" placeholder="Optional" value={values.city} onChange={handleChange} error={errors.city} />
          <SelectField
            label="Gender"
            name="gender"
            placeholder="Prefer not to say"
            options={GENDERS}
            value={values.gender}
            onChange={handleChange}
            error={errors.gender}
          />
        </div>
        <Button type="submit" size="lg" className="w-full" loading={submitting}>
          Create account
        </Button>
      </form>
    </AuthShell>
  )
}
