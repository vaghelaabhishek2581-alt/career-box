import Cookies from 'js-cookie'

export function signOut () {
  // Remove authentication tokens from client-side cookies
  Cookies.remove('token')
  Cookies.remove('user')
  Cookies.remove('organizationId')

  // Clear any local storage if used
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('organizationId')
  }
}
export function isAuthenticated () {
  // Check for token in cookies
  const token = Cookies.get('token')
  if (token) return true

  // Fallback to localStorage
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('token')
  }

  return false
}
