import Cookies from 'js-cookie'

export function signOut() {
  // Remove authentication tokens from client-side cookies
  Cookies.remove('token')
  Cookies.remove('user')
  
  // Clear any local storage if used
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}
export function isAuthenticated() {
  // Check for token in cookies
  const token = Cookies.get('token')
  if (token) return true

  // Fallback to localStorage
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('token')
  }

  return false
}
