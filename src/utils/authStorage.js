// The backend returns a stateless Bearer JWT in the response body (no cookies), so the
// token has to live in browser storage. localStorage keeps the user signed in across tabs
// until the token expires. Trade-off: any XSS bug could read it, which is why the app
// never injects raw HTML and the token lifetime on the server is short (60 minutes).
const TOKEN_KEY = 'kashi.token'
const EXPIRES_KEY = 'kashi.tokenExpiresAt'

export function saveToken(token, expiresInSeconds) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(EXPIRES_KEY, String(Date.now() + expiresInSeconds * 1000))
}

export function getTokenExpiry() {
  const value = Number(localStorage.getItem(EXPIRES_KEY))
  return Number.isFinite(value) && value > 0 ? value : null
}

/** Returns the stored token, or null if there is none or it has expired. */
export function getToken() {
  const token = localStorage.getItem(TOKEN_KEY)
  const expiresAt = getTokenExpiry()
  if (!token) return null
  if (expiresAt && Date.now() >= expiresAt) {
    clearToken()
    return null
  }
  return token
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(EXPIRES_KEY)
}
