import axios from 'axios'
import Cookies from 'js-cookie'
import { API_URL } from '@/config/constants'

const axiosInstance = axios.create({
  baseURL: API_URL,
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
    const organizationId = Cookies.get('organizationId')
    if (token && !authRoutes.some(route => config.url?.includes(route))) {
      config.headers.Authorization = `${token}`
      config.headers.organizationId = `${organizationId}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

export default axiosInstance
