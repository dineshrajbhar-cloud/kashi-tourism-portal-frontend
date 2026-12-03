import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** Full-screen image viewer on a native <dialog>. Arrow keys move between images, Escape closes. */
export default function Lightbox({ images, index, onClose, onNavigate }) {
  const dialogRef = useRef(null)
  const open = index !== null && images[index] !== undefined
  const image = open ? images[index] : null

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
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') onNavigate((index + 1) % images.length)
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, index, images.length, onNavigate])

  const arrow = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/25'

  return (
    <dialog ref={dialogRef} className="modal h-dvh w-screen max-w-none bg-night-950/95" onClose={onClose} aria-label="Image viewer">
      {image && (
        <div className="relative flex h-dvh w-screen flex-col items-center justify-center px-4 py-16 sm:px-20">
          <button type="button" onClick={onClose} aria-label="Close image viewer" className="absolute top-4 right-4 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/25">
            <X className="h-5 w-5" />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => onNavigate((index - 1 + images.length) % images.length)} aria-label="Previous image" className={`${arrow} left-3 sm:left-6`}>
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button type="button" onClick={() => onNavigate((index + 1) % images.length)} aria-label="Next image" className={`${arrow} right-3 sm:right-6`}>
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <img src={image.imageUrl} alt={image.title} className="max-h-[75dvh] max-w-full rounded-2xl object-contain shadow-lift" />
          <div className="mt-5 max-w-2xl text-center">
            <p className="font-display text-xl font-semibold text-white">{image.title}</p>
            {image.caption && <p className="mt-1 text-sm text-night-100">{image.caption}</p>}
            <p className="mt-3 text-xs text-night-300">
              {index + 1} of {images.length}
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
