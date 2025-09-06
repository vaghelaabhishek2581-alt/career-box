/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import { RootState } from '../store'
import toast from 'react-hot-toast'
import axiosInstance from '../axiosInstance'
import { API_URL } from '@/config/constants'
// Defining interfaces for OrganizationCourse data
interface OrganizationProfileInfo {
  organizationName: string
  organizationCategory: string
  publicUrl: string
  tagline: string
}

interface OrganizationDetails {
  organizationType: string
  industry: string[]
  foundedYear: number
  companySize: string
  overview: string
}

interface ContactInformation {
  phoneNumber: {
    countryCode: string
    number: string
  }
  email: string
  website: string
}

interface RegistrationDetails {
  CIN: string
  PAN: string
  GST: string
  TAN: string
}

interface LicenseInformation {
  tradeLicenseNumber: string
  licenseExpiryDate: string
  MSMERegistrationNumber: string
  importExportCode: string
}

interface Location {
  addressType: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  isPrimary: boolean
  _id: string
  createdAt: string
  updatedAt: string
}

interface RequiredDocument {
  documentType: string
  fileUrl: string
  fileName: string
  uploadedAt: string
  _id: string
}

interface OrganizationId {
  profileInfo: OrganizationProfileInfo
  organizationDetails: OrganizationDetails
  contactInformation: ContactInformation
  registrationDetails: RegistrationDetails
  licenseInformation: LicenseInformation
  _id: string
  userId: string
  type: string
  specialities: string[]
  locations: Location[]
  isVerified: boolean
  contactViaMobile: boolean
  contactViaEmail: boolean
  subscribeToNewsletter: boolean
  termsAccepted: boolean
  requiredDocuments: RequiredDocument[]
  createdAt: string
  updatedAt: string
  __v: number
  coverImage: string
  profileImage: string
}

interface CourseId {
  _id: string
  name: string
  description: string
  program: string
  level: string
  createdAt: string
  updatedAt: string
  __v: number
}

interface ExamAccepted {
  _id: string
  name: string
  fullName: string
  conductingBody: string
  examFrequency: string
  examMode: string
  officialWebsite: string
  __v: number
}

interface EligibilityRequirement {
  courseId: CourseId
  grade: string
  percentage: string
  _id: string
}

export interface OrganizationCourse {
  _id: string
  courseId: CourseId
  specializations: string[]
  applicableStreams: string[]
  duration: number
  feesAmount: number
  feesDuration: string
  highestPackageAmount: string
  totalSeats: number
  managementQuota: number
  examsAccepted: ExamAccepted[]
  eligibilityRequirements: EligibilityRequirement[] | any[]
  createdAt: string
  updatedAt: string
  __v: number
}

// Defining initial state structure
interface OrganizationCourseState {
  organizationCourses: OrganizationCourse[] | any[]
  organizationCoursesPages: number
  organizationCoursesTotal: number
  currentOrganizationPage: number
  courses: CourseId[] | any[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  exams: ExamAccepted[] | any[]
  currentOrganizationCourse: OrganizationCourse | any
}

const initialState: OrganizationCourseState = {
  organizationCourses: [],
  organizationCoursesPages: 1,
  organizationCoursesTotal: 1,
  currentOrganizationPage: 1,
  currentOrganizationCourse: {},
  courses: [],
  exams: [],
  status: 'idle',
  error: null
}

export const createOrUpdateOrganizationCourse =
  createAsyncThunk<OrganizationCourse>(
    'organizationCourse/createOrUpdateOrganizationCourse',
    async (organizationCourseData, { rejectWithValue }) => {
      try {
        console.log('organizationCourseData', organizationCourseData)
        const response = await axiosInstance.post<OrganizationCourse>(
          `${API_URL}/api/organization/organization-course`,
          organizationCourseData
        )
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
export const getCourses = createAsyncThunk<any[]>(
  'organizationCourse/getCourses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/organization/course`
      )
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  }
)
export const getOrganizationCourses = createAsyncThunk<
  any,
  {
    organizationId?: string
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
      limit = 1,
      level = '',
      program = ''
    } = params
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/organization/organization-course`,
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

// export const getOrganizationCourses = createAsyncThunk<any[]>(
//   'organizationCourse/getOrganizationCourses',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.get(
//         `${API_URL}/api/organization/organization-course`
//       )
//       return response.data
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data)
//     }
//   }
// )
export const deleteOrganizationCourse = createAsyncThunk(
  'organizationCourse/deleteOrganizationCourse',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `${API_URL}/api/organization/organization-course/${courseId}`
      )
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  }
)
export const getExams = createAsyncThunk<any[]>(
  'organizationCourse/getExams',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/organization/exam`
      )
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data)
    }
  }
)
// Creating the organizationCourse slice with reducers and extraReducers for async actions
const organizationCourseSlice = createSlice({
  name: 'organizationCourse',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(createOrUpdateOrganizationCourse.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(createOrUpdateOrganizationCourse.fulfilled, state => {
        state.status = 'succeeded' // Marking API call as successful
      })
      .addCase(createOrUpdateOrganizationCourse.rejected, state => {
        state.status = 'failed' // Marking API call as failed
      })
      .addCase(getCourses.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(getCourses.fulfilled, (state, action) => {
        state.status = 'succeeded' // Marking API call as successful
        state.courses = action.payload // Storing returned courses data
      })
      .addCase(getCourses.rejected, state => {
        state.status = 'failed' // Marking API call as failed
      })
      .addCase(getExams.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(getExams.fulfilled, (state, action) => {
        state.status = 'succeeded' // Marking API call as successful
        state.exams = action.payload // Storing returned courses data
      })
      .addCase(getExams.rejected, state => {
        state.status = 'failed' // Marking API call as failed
      })
      .addCase(getOrganizationCourses.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(
        getOrganizationCourses.fulfilled,
        (state, action: PayloadAction<any>) => {
          console.log('action.payload', action.payload)
          state.status = 'succeeded' // Marking API call as successful
          state.organizationCourses = action.payload.data // Storing returned courses data
          state.organizationCoursesPages = action.payload.totalPages
          state.organizationCoursesTotal = action.payload.total
        }
      )
      .addCase(
        getOrganizationCourses.rejected,
        (state, action: PayloadAction<any>) => {
          state.status = 'failed' // Marking API call as failed
          state.error = action.payload // Storing error message
        }
      )
  }
})

// Exporting the reducer
export default organizationCourseSlice.reducer
// Selector function to get organization course data from state
export const selectOrganizationCourses = (state: RootState) =>
  (state.organizationCourse as any).organizationCourses
export const selectOrganizationCoursePages = (state: RootState) =>
  (state.organizationCourse as any).organizationCoursesPages
export const selectOrganizationCourseTotal = (state: RootState) =>
  (state.organizationCourse as any).organizationCoursesTotal
export const selectOrganizationCourseCurrentPage = (state: RootState) =>
  (state.organizationCourse as any).currentOrganizationPage
export const selectOrganizationCourseCurrentCourse = (state: RootState) =>
  (state.organizationCourse as any).currentOrganizationCourse
export const selectOrganizationCourseStatus = (state: RootState) =>
  (state.organizationCourse as any).status
export const selectOrganizationCourseError = (state: RootState) =>
  (state.organizationCourse as any).error
