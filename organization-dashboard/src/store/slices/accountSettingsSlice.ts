/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import toast from 'react-hot-toast'
import axiosInstance from '../axiosInstance'
import { API_URL } from '@/config/constants'

// Async thunks for Privacy & Data Controls
export const updatePrivacySettings = createAsyncThunk(
  'account/updatePrivacySettings',
  async (formData: any, { rejectWithValue }: any) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/privacy-settings`,
        formData
      )
      toast.success('Privacy settings updated successfully!')
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data || 'Failed to update privacy settings!'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

// Async thunks for Notifications
export const updateNotificationPreferences = createAsyncThunk(
  'account/updateNotificationPreferences',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/notification-preferences`,
        formData
      )
      toast.success('Notification preferences updated successfully!')
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data || 'Failed to update notification preferences!'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

// Async thunks for Address Management
export const updateAddressSettings = createAsyncThunk(
  'account/updateAddressSettings',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/addresses`,
        formData
      )
      toast.success('Address settings updated successfully!')
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data || 'Failed to update address settings!'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

// Async thunks for Activity Log Management
export const updateActivityLogSettings = createAsyncThunk(
  'account/updateActivityLogSettings',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/activity-log`,
        formData
      )
      toast.success('Activity log settings updated successfully!')
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data || 'Failed to update activity log settings!'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)

// Async thunks for Professional Skills Management
export const updateProfessionalSkills = createAsyncThunk(
  'account/updateProfessionalSkills',
  async (formData: any, { rejectWithValue }: any) => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/profile/professionalSkills`,
        formData
      )
      toast.success('Professional skills updated successfully!', {
        id: 'updateProfessionalSkillsSuccess',
        duration: 3000
      })
      return response.data
    } catch (error: any) {
      const errorMessage =
        error.response?.data || 'Failed to update professional skills!'
      toast.error(errorMessage, {
        id: 'updateProfessionalSkillsError',
        duration: 3000
      })
      return rejectWithValue(errorMessage)
    }
  }
)

const accountSettingsSlice = createSlice({
  name: 'accountSettings',
  initialState: {
    data: null,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(updatePrivacySettings.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updatePrivacySettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(updatePrivacySettings.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(updateNotificationPreferences.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateNotificationPreferences.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(updateNotificationPreferences.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(updateAddressSettings.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateAddressSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(updateAddressSettings.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
      .addCase(updateActivityLogSettings.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateActivityLogSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(updateActivityLogSettings.rejected, state => {
        state.loading = false
        //TO-DO show error toast letter
        // state.error = action.payload
      })
  }
})

export default accountSettingsSlice.reducer
