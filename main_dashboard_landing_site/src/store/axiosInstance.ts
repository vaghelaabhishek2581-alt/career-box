import { BACKEND_URL } from '@/config/constant'
import axios from 'axios'
import Cookies from 'js-cookie'

const axiosInstance = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true
})

// List of API endpoints that don't require authentication
const authRoutes = [
  '/auth/signin',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/confirm-otp'
]

// Add a request interceptor to include/exclude the token in headers
axiosInstance.interceptors.request.use(
  config => {
    const token = Cookies.get('token')
    if (token && !authRoutes.some(route => config.url?.includes(route))) {
      config.headers.Authorization = `${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

export default axiosInstance
