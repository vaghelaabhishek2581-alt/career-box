export interface User {
  id: string
  name: string
  phone: string
  avatar: string
  email?: string
  role?: 'student' | 'admin' | 'user'
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  lastLoggedInUser?: User
}

export interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  lastLoggedInUser?: User
  login: (pin: string) => Promise<void>
  logout: () => void
}
