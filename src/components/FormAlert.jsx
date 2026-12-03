import { AlertCircle } from 'lucide-react'

export default function FormAlert({ message }) {
  if (!message) return null
  return (
    <div role="alert" className="flex gap-3 rounded-2xl border border-sindoor-500/25 bg-sindoor-50 p-4 text-sm text-sindoor-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
