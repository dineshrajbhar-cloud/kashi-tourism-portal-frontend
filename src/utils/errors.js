/** Turns an Axios error into a message that is safe and useful to show to a person. */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error?.isAxiosError) return fallback

  if (!error.response) {
    if (error.code === 'ECONNABORTED') return 'The server took too long to respond. Please try again.'
    return 'Cannot reach the server. Check your connection and that the backend is running.'
  }

  const message = error.response.data?.message
  if (typeof message === 'string' && message.trim()) return message
  if (error.response.status >= 500) return 'The server ran into a problem. Please try again shortly.'
  return fallback
}

/** Field-level messages from a 400 validation response: { fieldName: 'message' }. */
export function getFieldErrors(error) {
  const fieldErrors = error?.response?.data?.fieldErrors
  return fieldErrors && typeof fieldErrors === 'object' ? fieldErrors : {}
}

export function getStatus(error) {
  return error?.response?.status ?? null
}
