import { Hourglass } from 'lucide-react'
import Badge from '@/components/ui/Badge'

/**
 * Clearly separated placeholder for features the backend does not provide yet.
 * It is not connected to any API and shows no sample data.
 */
export default function ComingSoon({ title, children, notes = [] }) {
  return (
    <div className="rounded-3xl border border-dashed border-night-200 bg-white p-8 sm:p-10">
      <div className="flex items-start gap-5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-night-50 text-night-600">
          <Hourglass className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <Badge tone="night">Not available yet</Badge>
          <h2 className="mt-3 text-2xl font-semibold text-night-900">{title}</h2>
          <div className="mt-3 max-w-xl space-y-3 text-sm leading-relaxed text-muted">{children}</div>
          {notes.length > 0 && (
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted">
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
