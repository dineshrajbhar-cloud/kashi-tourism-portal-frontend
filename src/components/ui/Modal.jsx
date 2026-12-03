import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'

const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' }

/**
 * Accessible modal built on the native <dialog> element, which provides focus trapping,
 * the Escape key and a backdrop. `onClose` is called for Escape, the X button and backdrop clicks.
 */
export default function Modal({ open, onClose, title, description, size = 'md', children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="modal w-full"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> itself, not on the panel inside it.
        if (event.target === dialogRef.current) onClose()
      }}
      aria-labelledby="modal-title"
    >
      {open && (
        <div className="flex min-h-dvh items-end justify-center p-0 sm:items-center sm:p-6">
          <div
            className={cn(
              'modal-panel flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl',
              widths[size],
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand-200 px-6 py-5">
              <div>
                <h2 id="modal-title" className="text-xl font-semibold text-night-900">
                  {title}
                </h2>
                {description && <p className="mt-1 text-sm text-muted">{description}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="-mr-2 rounded-full p-2 text-muted transition hover:bg-sand-100 hover:text-night-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-5">{children}</div>
          </div>
        </div>
      )}
    </dialog>
  )
}
