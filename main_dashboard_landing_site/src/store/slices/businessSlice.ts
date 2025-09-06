/* eslint-disable @typescript-eslint/no-explicit-any */
import { BACKEND_URL } from '@/config/constant'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import toast from 'react-hot-toast'

// Define API endpoint
const API_URL = `${BACKEND_URL}/auth/business-inquiry`

// Async thunk to handle form submission
export const enrollBusiness = createAsyncThunk(
  'business/enroll',
  async (formData, { rejectWithValue }) => {
    try {
      const config = { headers: { 'Content-Type': 'multipart/form-data' } }
      const response = await axios.post(API_URL, formData, config)
      toast.success(
        'Your application has been submitted successfully! Our Team will shortly contact you'
      )
      return response.data
    } catch (error: any) {
      const errorMessage = error.response.data
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

const businessSlice = createSlice({
  name: 'business',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(enrollBusiness.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(enrollBusiness.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(enrollBusiness.rejected, state => {
        state.loading = false
      })
  }
})

export default businessSlice.reducer
