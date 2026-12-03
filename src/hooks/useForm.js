import { useCallback, useState } from 'react'

/**
 * Minimal form state: values, per-field errors and helpers.
 * `validate(values)` must return an object that only contains the fields that failed.
 */
export function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  /** `value` can be a function that receives the current value of the field. */
  const setValue = useCallback((name, value) => {
    setValues((current) => ({
      ...current,
      [name]: typeof value === 'function' ? value(current[name]) : value,
    }))
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
  }, [])

  const handleChange = useCallback(
    (event) => setValue(event.target.name, event.target.value),
    [setValue],
  )

  /** Validates the current values, stores the errors and returns true when the form is valid. */
  const runValidation = useCallback(() => {
    const found = validate(values)
    setErrors(found)
    return Object.keys(found).length === 0
  }, [validate, values])

  const setServerErrors = useCallback((fieldErrors) => {
    setErrors((current) => ({ ...current, ...fieldErrors }))
  }, [])

  const reset = useCallback((next = initialValues) => {
    setValues(next)
    setErrors({})
  }, [initialValues])

  return { values, errors, handleChange, setValue, runValidation, setServerErrors, reset }
}
