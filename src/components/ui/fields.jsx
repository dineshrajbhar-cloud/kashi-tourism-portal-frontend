import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/utils/cn'

const controlClasses = (error) =>
  cn(
    'block w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink shadow-sm transition placeholder:text-muted/70',
    'dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400',
    'focus:border-saffron-500 focus:outline-none focus:ring-4 focus:ring-saffron-200/60',
    'disabled:cursor-not-allowed disabled:bg-sand-100 dark:disabled:bg-slate-700',
    error
      ? 'border-sindoor-500'
      : 'border-sand-300 hover:border-sand-400 dark:hover:border-slate-500',
  )

/** Label, control and message shared by every field. */
function FieldFrame({ id, label, required, error, hint, className, children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-night-800 dark:text-slate-100"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-sindoor-600 dark:text-red-400">
            {' '}*
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p
          id={`${id}-message`}
          role="alert"
          className="mt-1.5 text-sm text-sindoor-600 dark:text-red-400"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p
            id={`${id}-message`}
            className="mt-1.5 text-xs text-muted dark:text-slate-400"
          >
            {hint}
          </p>
        )
      )}
    </div>
  )
}

function useFieldProps(error, hint) {
  const id = useId()

  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || hint ? `${id}-message` : undefined,
  }
}

export function TextField({ label, error, hint, required, className, ...props }) {
  const field = useFieldProps(error, hint)

  return (
    <FieldFrame
      id={field.id}
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={className}
    >
      <input
        {...props}
        id={field.id}
        aria-invalid={field['aria-invalid']}
        aria-describedby={field['aria-describedby']}
        aria-required={required || undefined}
        className={controlClasses(error)}
      />
    </FieldFrame>
  )
}

export function PasswordField({ label, error, hint, required, className, ...props }) {
  const field = useFieldProps(error, hint)
  const [visible, setVisible] = useState(false)

  return (
    <FieldFrame
      id={field.id}
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={className}
    >
      <div className="relative">
        <input
          {...props}
          id={field.id}
          type={visible ? 'text' : 'password'}
          aria-invalid={field['aria-invalid']}
          aria-describedby={field['aria-describedby']}
          aria-required={required || undefined}
          className={cn(controlClasses(error), 'pr-12')}
        />

        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-night-800 dark:text-slate-400 dark:hover:text-white"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>
    </FieldFrame>
  )
}

export function TextArea({ label, error, hint, required, className, rows = 4, ...props }) {
  const field = useFieldProps(error, hint)

  return (
    <FieldFrame
      id={field.id}
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={className}
    >
      <textarea
        {...props}
        id={field.id}
        rows={rows}
        aria-invalid={field['aria-invalid']}
        aria-describedby={field['aria-describedby']}
        aria-required={required || undefined}
        className={cn(controlClasses(error), 'resize-y')}
      />
    </FieldFrame>
  )
}

export function SelectField({
  label,
  error,
  hint,
  required,
  className,
  options,
  placeholder,
  ...props
}) {
  const field = useFieldProps(error, hint)

  return (
    <FieldFrame
      id={field.id}
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={className}
    >
      <select
        {...props}
        id={field.id}
        aria-invalid={field['aria-invalid']}
        aria-describedby={field['aria-describedby']}
        aria-required={required || undefined}
        className={controlClasses(error)}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldFrame>
  )
}

// import { useId, useState } from 'react'
// import { Eye, EyeOff } from 'lucide-react'
// import { cn } from '@/utils/cn'

// const controlClasses = (error) =>
//   cn(
//     'block w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink shadow-sm transition placeholder:text-muted/70',
//     'focus:border-saffron-500 focus:outline-none focus:ring-4 focus:ring-saffron-200/60',
//     'disabled:cursor-not-allowed disabled:bg-sand-100',
//     error ? 'border-sindoor-500' : 'border-sand-300 hover:border-sand-400',
//   )

// /** Label, control and message shared by every field. */
// function FieldFrame({ id, label, required, error, hint, className, children }) {
//   return (
//     <div className={className}>
//       <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-night-800">
//         {label}
//         {required && (
//           <span aria-hidden="true" className="text-sindoor-600">
//             {' '}*
//           </span>
//         )}
//       </label>
//       {children}
//       {error ? (
//         <p id={`${id}-message`} role="alert" className="mt-1.5 text-sm text-sindoor-600">
//           {error}
//         </p>
//       ) : (
//         hint && (
//           <p id={`${id}-message`} className="mt-1.5 text-xs text-muted">
//             {hint}
//           </p>
//         )
//       )}
//     </div>
//   )
// }

// function useFieldProps(error, hint) {
//   const id = useId()
//   return {
//     id,
//     'aria-invalid': error ? true : undefined,
//     'aria-describedby': error || hint ? `${id}-message` : undefined,
//   }
// }

// export function TextField({ label, error, hint, required, className, ...props }) {
//   const field = useFieldProps(error, hint)
//   return (
//     <FieldFrame id={field.id} label={label} required={required} error={error} hint={hint} className={className}>
//       <input
//         {...props}
//         id={field.id}
//         aria-invalid={field['aria-invalid']}
//         aria-describedby={field['aria-describedby']}
//         aria-required={required || undefined}
//         className={controlClasses(error)}
//       />
//     </FieldFrame>
//   )
// }

// export function PasswordField({ label, error, hint, required, className, ...props }) {
//   const field = useFieldProps(error, hint)
//   const [visible, setVisible] = useState(false)
//   return (
//     <FieldFrame id={field.id} label={label} required={required} error={error} hint={hint} className={className}>
//       <div className="relative">
//         <input
//           {...props}
//           id={field.id}
//           type={visible ? 'text' : 'password'}
//           aria-invalid={field['aria-invalid']}
//           aria-describedby={field['aria-describedby']}
//           aria-required={required || undefined}
//           className={cn(controlClasses(error), 'pr-12')}
//         />
//         <button
//           type="button"
//           onClick={() => setVisible((value) => !value)}
//           aria-label={visible ? 'Hide password' : 'Show password'}
//           className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-night-800"
//         >
//           {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//         </button>
//       </div>
//     </FieldFrame>
//   )
// }

// export function TextArea({ label, error, hint, required, className, rows = 4, ...props }) {
//   const field = useFieldProps(error, hint)
//   return (
//     <FieldFrame id={field.id} label={label} required={required} error={error} hint={hint} className={className}>
//       <textarea
//         {...props}
//         id={field.id}
//         rows={rows}
//         aria-invalid={field['aria-invalid']}
//         aria-describedby={field['aria-describedby']}
//         aria-required={required || undefined}
//         className={cn(controlClasses(error), 'resize-y')}
//       />
//     </FieldFrame>
//   )
// }

// export function SelectField({ label, error, hint, required, className, options, placeholder, ...props }) {
//   const field = useFieldProps(error, hint)
//   return (
//     <FieldFrame id={field.id} label={label} required={required} error={error} hint={hint} className={className}>
//       <select
//         {...props}
//         id={field.id}
//         aria-invalid={field['aria-invalid']}
//         aria-describedby={field['aria-describedby']}
//         aria-required={required || undefined}
//         className={controlClasses(error)}
//       >
//         {placeholder !== undefined && <option value="">{placeholder}</option>}
//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </FieldFrame>
//   )
// }
