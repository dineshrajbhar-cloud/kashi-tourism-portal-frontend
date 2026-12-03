import { useEffect, useState } from 'react'
import { CheckCircle2, MessageSquareHeart, ShieldCheck } from 'lucide-react'
import Container from '@/components/Container'
import FormAlert from '@/components/FormAlert'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/ui/Button'
import { TextArea, TextField } from '@/components/ui/fields'
import { useAuth } from '@/hooks/useAuth'
import { useForm } from '@/hooks/useForm'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { feedbackService } from '@/services/feedbackService'
import { getErrorMessage, getFieldErrors } from '@/utils/errors'
import { validateFeedback } from '@/utils/validators'

export default function Contact() {
  usePageTitle('Contact')
  const { user, isAuthenticated } = useAuth()
  const toast = useToast()
  const form = useForm({
    initialValues: { name: user?.name ?? '', email: user?.email ?? '', message: '' },
    validate: validateFeedback,
  })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [sent, setSent] = useState(false)

  // The account may finish loading after this page opens: fill in empty name and email then
  const { setValue } = form
  useEffect(() => {
    if (!user) return
    setValue('name', (current) => current || user.name)
    setValue('email', (current) => current || user.email)
  }, [user, setValue])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    if (!form.runValidation()) return

    setSubmitting(true)
    try {
      const { name, email, message } = form.values
      await feedbackService.send({ name: name.trim(), email: email.trim(), message: message.trim() })
      toast.success('Thank you. Your message has been sent.')
      setSent(true)
    } catch (error) {
      form.setServerErrors(getFieldErrors(error))
      setFormError(getErrorMessage(error, 'Could not send your message.'))
    } finally {
      setSubmitting(false)
    }
  }

  const sendAnother = () => {
    form.reset({ name: user?.name ?? '', email: user?.email ?? '', message: '' })
    setSent(false)
  }

  const { values, errors, handleChange } = form

  return (
    <>
      <PageHeader
        eyebrow="Contact and feedback"
        title="Tell us what would make your visit better"
        description="Spotted a mistake, want to suggest a place, or have a question about the guide? Send us a note."
      />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200 sm:p-9">
          {sent ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ganga-100 text-ganga-700">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-night-900">Message received</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Thank you for taking the time to write. The portal team reads every message.
              </p>
              <Button variant="outline" className="mt-8" onClick={sendAnother}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <FormAlert message={formError} />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Your name" name="name" autoComplete="name" required value={values.name} onChange={handleChange} error={errors.name} />
                <TextField label="Email" name="email" type="email" autoComplete="email" required value={values.email} onChange={handleChange} error={errors.email} />
              </div>
              <TextArea
                label="Message"
                name="message"
                rows={7}
                required
                hint={`${values.message.length} / 2000`}
                value={values.message}
                onChange={handleChange}
                error={errors.message}
              />
              <Button type="submit" size="lg" loading={submitting}>
                Send message
              </Button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl bg-saffron-50 p-7 ring-1 ring-saffron-200">
            <MessageSquareHeart className="h-7 w-7 text-saffron-700" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-night-900">Your voice shapes the guide</h2>
            <p className="mt-2 text-sm leading-relaxed text-night-800">
              Feedback goes straight to the portal administrators and helps decide which places and details to add next.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
            <ShieldCheck className="h-7 w-7 text-ganga-600" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-night-900">How it is used</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {isAuthenticated
                ? 'Because you are signed in, your message is linked to your account so we can follow up if needed.'
                : 'You can write as a guest. If you sign in first, your message is linked to your account.'}
            </p>
          </div>
        </aside>
      </Container>
    </>
  )
}
