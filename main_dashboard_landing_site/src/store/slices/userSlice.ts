/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import toast from 'react-hot-toast'
import Cookies from 'js-cookie'
import axiosInstance from '../axiosInstance'
import { BACKEND_URL } from '@/config/constant'
// Define API endpoints
const API_URL = `${BACKEND_URL}`

interface SignupFormData {
  email?: string
  phoneNumber?: string
  firstName?: string
  lastName?: string
  companyName?: string
}
interface SigninFormData {
  identifier?: string
  password?: string
}
interface ConfirmOtpFormData {
  identifier?: string
  otp?: string
}

// Async thunk for user signup
export const sendOtp = createAsyncThunk(
  'user/sendOtp',
  async (formData: SignupFormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/auth/resend-otp`, formData)
      toast.success(response.data.message, {
        id: 'sendOtpSuccess',
        duration: 3000
      })
      return response.data
    } catch (error: any) {
      const errorMessage = error.response?.data.message || 'Failed to send OTP!'
      toast.error(errorMessage, {
        id: 'sendOtpError',
        duration: 3000
      })
      return rejectWithValue(errorMessage)
    }
  }
)
export const confirmOtp = createAsyncThunk(
  'user/confirmOtp',
  async (formData: ConfirmOtpFormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/auth/confirm-otp`,
        formData,
        {
          withCredentials: true
        }
      )
      toast.success(response.data.message, {
        id: 'confirmOtpSuccess',
        duration: 3000
      })
      if (response.data.success) {
        toast.success(response.data.message, {
          id: 'confirmOtpSuccess',
          duration: 3000
        })
      } else {
        toast.error(response.data.message, {
          id: 'confirmOtpError',
          duration: 3000
        })
      }
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data.message || 'Failed to confirm OTP!'
      toast.error(errorMessage, {
        id: 'confirmOtpError',
        duration: 3000
      })
      return rejectWithValue(errorMessage)
    }
  }
)
export const createPassword = createAsyncThunk(
  'user/createPassword',
  async ({ password }: { password: string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/api/user/create-password`, {
        password
      })
      toast.success(response.data.message, {
        id: 'createPasswordSuccess',
        duration: 3000
      })
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data.message || 'Failed to create password!'
      toast.error(errorMessage, {
        id: 'createPasswordError',
        duration: 3000
      })
      return rejectWithValue(errorMessage)
    }
  }
)

export const userSignup = createAsyncThunk(
  'user/signup',
  async (formData: SignupFormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/auth/register`, formData)
      toast.success(response.data.message, {
        id: 'signupSuccess',
        duration: 3000
      })
      return response.data
    } catch (error: any) {
      const errorMessage = error.response?.data.message || 'Signup failed!'
      toast.error(errorMessage, {
        id: 'signupError',
        duration: 3000
      })
      return rejectWithValue(errorMessage)
    }
  }
)
// Async thunk for user signin
export const userSignin = createAsyncThunk(
  'user/signin',
  async (formData: SigninFormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/auth/login`, formData)
      toast.success(response.data.message, {
        id: 'signInSuccess',
        duration: 3000,
        icon: '🔑'
      })
      Cookies.set('token', response.data.token)
      return response.data
    } catch (error: any) {
      toast.error(error.response.data.message, {
        id: 'signInError',
        duration: 3000
      })
      return rejectWithValue(error.response.data.message)
    }
  }
)

// Async thunk for forgot password
export const forgotPassword = createAsyncThunk(
  'user/forgotPassword',
  async (email, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/auth/forgot-password`, {
        email
      })
      toast.success('Password reset link sent to your email!')
      return response.data
    } catch (error: any) {
      const errorMessage = error.response?.data || 'Failed to send reset link!'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(userSignup.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(userSignup.fulfilled, (state, action) => {
        state.loading = false
        // state.data = action.payload
      })
      .addCase(userSignup.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(userSignin.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(userSignin.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(userSignin.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(forgotPassword.pending, state => {
        state.loading = true
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(forgotPassword.fulfilled, state => {
        state.loading = false
      })
      .addCase(forgotPassword.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
  }
})

export default userSlice.reducer
