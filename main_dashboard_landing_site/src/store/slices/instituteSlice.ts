/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import axiosInstance from '../axiosInstance'
import { BACKEND_URL } from '@/config/constant'

// Define API endpoint
const API_URL = `${BACKEND_URL}/inquiry/institute`

// Async thunk to handle form submission
export const registerInstitute = createAsyncThunk(
  'institute/register',
  async (formData: any, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(API_URL, formData)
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
export const getOrganizationCourses = createAsyncThunk<
  any,
  {
    organizationId: string
    search?: string
    page?: number
    limit?: number
    level?: string
    program?: string
  }
>(
  'organizationCourse/getOrganizationCourses',
  async (params: any, { rejectWithValue }) => {
    const {
      organizationId,
      search = '',
      page = 1,
      limit = 10,
      level = '',
      program = ''
    } = params
    try {
      const response = await axiosInstance.get(
        `${BACKEND_URL}/api/organization/organization-course`,
        {
          params: {
            organizationId,
            search,
            page,
            limit,
            level,
            program
          }
        }
      )
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  }
)
const instituteSlice = createSlice({
  name: 'institute',
  initialState: {
    data: null,
    loading: false,
    error: null,
    organizationCourses: [],
    organizationCoursesPages: 1,
    organizationCoursesTotal: 1,
    currentOrganizationPage: 1
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(registerInstitute.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(registerInstitute.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(registerInstitute.rejected, state => {
        state.loading = false
      })

      .addCase(getOrganizationCourses.fulfilled, (state, action) => {
        state.organizationCourses = action.payload.data // Storing returned courses data
        state.organizationCoursesPages = action.payload.totalPages
        state.organizationCoursesTotal = action.payload.total
      })
  }
})

export default instituteSlice.reducer
