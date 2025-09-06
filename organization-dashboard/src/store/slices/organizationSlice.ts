/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import { RootState } from '../store'
import axiosInstance from '../axiosInstance'

import {
  PageInfoPayload,
  SpecialtiesPayload,
  StatutoryProfilePayload,
  DeleteDocumentPayload
} from '@/types/organization'

import { Address, OrganizationDetailsInterface } from '@/types/business'
import { API_URL } from '@/config/constants'
const userId = process.env.USER_ID || '6800971515d39f1d8cf87597'
interface OrganizationState {
  profile: any | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  organizationList: any[]
  userProfile: any | null
}

export const initialState: OrganizationState = {
  profile: null,
  organizationList: [],
  status: 'idle',
  error: null,
  userProfile: null
}

export const getOrganizationProfile = createAsyncThunk(
  'organization/getOrganizationProfile',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${API_URL}/api/organization`)
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to fetch profile')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const getUserProfile = createAsyncThunk(
  'organization/getUserProfile',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${API_URL}/api/user/profile`)
      return res.data
    } catch (err: any) {
      toast.error('Failed to fetch profile')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const getOrganizationList = createAsyncThunk(
  'organization/getOrganizationList',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${API_URL}/api/organization/list`)
      toast.success('Organization List fetched Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to fetch organization list')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateProfileInfo = createAsyncThunk(
  'organization/updateProfileInfo',
  async (payload: PageInfoPayload, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/profile-info`,
        { ...payload, userId }
      )
      toast.success('Page info updated')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update profile info')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const uploadCoverImage = createAsyncThunk(
  'organization/uploadCoverImage',
  async (file: File, { rejectWithValue }) => {
    const formData = new FormData()
    formData.append('coverImage', file)
    formData.append('userId', userId)
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/cover-image`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      )
      toast.success('Cover Image Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update cover image')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const uploadProfileImage = createAsyncThunk(
  'organization/uploadProfileImage',
  async (file: File, { rejectWithValue }) => {
    try {
      const formData = new FormData()
      formData.append('profileImage', file)
      formData.append('userId', userId)

      const res = await axiosInstance.put(
        `${API_URL}/api/organization/profile-image`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      )
      toast.success('Profile Image Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update profile image')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateOrganizationDetail = createAsyncThunk(
  'organization/updateOrganizationDetail',
  async (payload: OrganizationDetailsInterface, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/organization-details`,
        { ...payload }
      )
      toast.success('Basic Info Updated Successfully')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update basic info')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateOrganizationHighlights = createAsyncThunk(
  'organization/updateOrganizationHighlights',
  async (payload: any, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/addOrUpdateHighlights`,
        payload
      )
      toast.success('Location Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update location')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateOrganizationPlacementOverView = createAsyncThunk(
  'organization/updateOrganizationPlacementOverView',
  async (payload: any, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/updatePlacementProcess`,
        payload
      )
      toast.success('Placement Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update location')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateOrganizationLocation = createAsyncThunk(
  'organization/updateOrganizationLocation',
  async (payload: Address, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/api/organization/location`,
        payload
      )
      toast.success('Location Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update location')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const addOrganizationLocation = createAsyncThunk(
  'organization/addOrganizationLocation',
  async (payload: Address, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${API_URL}/api/organization/location`,
        payload
      )
      toast.success('Location Added Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to add location')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const deleteOrganizationLocation = createAsyncThunk(
  'organization/deleteOrganizationLocation',
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(
        `${API_URL}/api/organization/location/`,
        { data: { locationId: id } }
      )
      toast.success('Location Updated Successfully')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update location')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateSpecialties = createAsyncThunk(
  'organization/updateSpecialties',
  async (payload: SpecialtiesPayload, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${API_URL}/instituteUser/v1/profile/specialtie`,
        payload
      )
      toast.success('Specialties updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update specialities')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateStatutoryProfile = createAsyncThunk(
  'organization/updateStatutoryProfile',
  async (payload: StatutoryProfilePayload, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${API_URL}/api/organization/statutory-profile`,
        payload
      )
      toast.success('Statutory profile updated')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to update statutory profile')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const uploadStatutoryDocument = createAsyncThunk(
  'organization/uploadStatutoryDocument',
  async (
    { file, documentType }: { file: File; documentType: string },
    { rejectWithValue }
  ) => {
    const formData = new FormData()
    formData.append('document', file)
    formData.append('documentType', documentType)
    formData.append('userId', userId)
    try {
      const res = await axiosInstance.post(
        `${API_URL}/api/organization/document`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      )
      toast.success('Document uploaded')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to upload document')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateDocument = createAsyncThunk(
  'organization/updateDocument',
  async (formData: FormData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${API_URL}/instituteUser/v1/profile/document`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      )
      toast.success('Document updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update document')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const deleteStatutoryDocument = createAsyncThunk(
  'organization/deleteStatutoryDocument',
  async (payload: DeleteDocumentPayload, { rejectWithValue }) => {
    try {
      console.log(payload)
      const res = await axiosInstance.request({
        url: `${API_URL}/api/organization/document`,
        method: 'delete',
        data: payload
      })
      toast.success('Document deleted')
      return res.data.data
    } catch (err: any) {
      toast.error('Failed to delete document')
      return rejectWithValue(err.response?.data)
    }
  }
)

const organizationSlice = createSlice({
  name: 'organization',
  initialState,
  reducers: {
    setOrganizationProfile (state, action: PayloadAction<any>) {
      state.profile = action.payload
    },
    resetState (state) {
      state.profile = initialState.profile
      state.userProfile = initialState.userProfile
      state.status = initialState.status
    }
  },
  extraReducers: builder => {
    builder
      .addCase(getOrganizationProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.userProfile = action.payload
        state.status = 'succeeded'
      })
      .addCase(getOrganizationList.fulfilled, (state, action) => {
        state.organizationList = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateProfileInfo.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(uploadCoverImage.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(uploadProfileImage.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateOrganizationDetail.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateSpecialties.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateStatutoryProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(uploadStatutoryDocument.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(deleteStatutoryDocument.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateDocument.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateOrganizationLocation.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(addOrganizationLocation.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })

      .addCase(deleteOrganizationLocation.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
  }
})

export const { setOrganizationProfile, resetState } = organizationSlice.actions
export const selectOrganization = (state: RootState) => state.organization
export default organizationSlice.reducer
