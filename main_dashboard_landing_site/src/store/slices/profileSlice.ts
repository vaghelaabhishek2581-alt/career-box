import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import toast from 'react-hot-toast'
import { RootState } from '../store'
import axiosInstance from '../axiosInstance'
import { BasicProfileFormData, ContactDetailsType, Skill } from '@/types/user'
import { BACKEND_URL } from '@/config/constant'

const baseUrl = BACKEND_URL

interface ProfileState {
  profile: any | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  otherOrganizations: any[]
}

const initialState: ProfileState = {
  profile: null,
  status: 'idle',
  error: null,
  otherOrganizations: []
}

// Existing fetchFullProfile thunk remains the same
export const fetchFullProfile = createAsyncThunk(
  'profile/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${baseUrl}/api/user/profile`)
      return res.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Error fetching profile')
    }
  }
)
export const fetchOtherOrganizations = createAsyncThunk(
  'profile/fetchOtherOrganizations',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${baseUrl}/api/organization/list`)
      return res.data.data
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Error fetching profile')
    }
  }
)
//update basic profile
export const updateBasicProfile = createAsyncThunk(
  'profile/updateBasicProfile',
  async (
    {
      basicProfile
    }: {
      basicProfile: BasicProfileFormData
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/basic-info`,
        {
          basicProfile
        }
      )
      toast.success('Profile updated Successfully')
      return res.data
    } catch (err: any) {
      toast.error('Failed to Update Basic Profile')
      return rejectWithValue(err.response?.data)
    }
  }
)
//update contact information
//update industry position

// Work Experience CRUD
export const addWorkExperience = createAsyncThunk(
  'profile/addWorkExperience',
  async (data: any, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/work-experiences`,
        data
      )
      toast.success('Work experience added')
      return res.data
    } catch (err: any) {
      toast.error('Failed to add work experience')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateWorkExperience = createAsyncThunk(
  'profile/updateWorkExperience',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${baseUrl}/api/user/profile/work-experiences/${id}`,
        data
      )
      toast.success('Work experience updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update work experience')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateWorkExperiencePosition = createAsyncThunk(
  'profile/updateWorkExperiencePosition',
  async (
    {
      experienceId,
      positionId,
      data
    }: { experienceId?: string; positionId?: string; data: any },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.put(
        `${baseUrl}/api/user/profile/work-experiences/${experienceId}/${positionId}`,
        data
      )
      toast.success('Work experience updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update work experience')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const deleteWorkExperience = createAsyncThunk(
  'profile/deleteWorkExperience',
  async ({ experienceId }: { experienceId?: string }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(
        `${baseUrl}/api/user/profile/work-experiences/${experienceId}`
      )
      toast.success('Work experience deleted')
      return res.data
    } catch (err: any) {
      toast.error('Failed to delete work experience')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const deleteWorkExperiencePosition = createAsyncThunk(
  'profile/deleteWorkExperiencePosition',
  async (
    {
      experienceId,
      positionId
    }: { experienceId?: string; positionId?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.delete(
        `${baseUrl}/api/user/profile/work-experiences/${experienceId}/${positionId}`
      )
      toast.success('Work experience deleted')
      return res.data
    } catch (err: any) {
      toast.error('Failed to delete work experience')
      return rejectWithValue(err.response?.data)
    }
  }
)

// Education Details CRUD
export const addEducationDetail = createAsyncThunk(
  'profile/addEducationDetail',
  async ({ data }: any, { rejectWithValue }) => {
    try {
      console.log(data)
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/education-details`,
        { educationDetails: [data] }
      )
      toast.success('Education detail added')
      return res.data
    } catch (err: any) {
      toast.error('Failed to add education detail')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateEducationDetail = createAsyncThunk(
  'profile/updateEducationDetail',
  async ({ id, data }: { id?: string; data: any }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${baseUrl}/api/user/profile/education-details/${id}`,
        data
      )
      toast.success('Education detail updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update education detail')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const deleteEducationDetail = createAsyncThunk(
  'profile/deleteEducationDetail',
  async ({ educationId }: { educationId: string }, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(
        `${baseUrl}/api/user/profile/education-details/${educationId}`
      )
      toast.success('Education detail deleted')
      return educationId
    } catch (err: any) {
      toast.error('Failed to delete education detail')
      return rejectWithValue(err.response?.data)
    }
  }
)

// Languages CRUD
export const updateLanguage = createAsyncThunk(
  'profile/addLanguage',
  async (data: any, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/languages`,
        {
          perferLanguages: data
        }
      )
      toast.success('Language updated sucessfully')
      return res.data
    } catch (err: any) {
      toast.error('Failed to updated language')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateSkills = createAsyncThunk(
  'profile/updateSkills',
  async (
    { professionalSkills }: { professionalSkills: Skill[] },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/professional-skills`,
        { professionalSkills }
      )
      toast.success('Skill updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update language')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const deleteLanguage = createAsyncThunk(
  'profile/deleteLanguage',
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`${baseUrl}/api/user/profile/languages/${id}`)
      toast.success('Language deleted')
      return id
    } catch (err: any) {
      toast.error('Failed to delete language')
      return rejectWithValue(err.response?.data)
    }
  }
)

// Basic Info CRUD
export const addBasicInfo = createAsyncThunk(
  'profile/addBasicInfo',
  async (data: any, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/basic-info`,
        data
      )
      toast.success('Basic info added')
      return res.data
    } catch (err: any) {
      toast.error('Failed to add basic info')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const updateBasicInfo = createAsyncThunk(
  'profile/updateBasicInfo',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(
        `${baseUrl}/api/user/profile/basic-info/${id}`,
        data
      )
      toast.success('Basic info updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update basic info')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const updateContactInformation = createAsyncThunk(
  'profile/updateContactInformation',
  async (contactDetails: ContactDetailsType, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `${baseUrl}/api/user/profile/contact-information`,
        { contactDetails }
      )
      toast.success('Contact information updated')
      return res.data
    } catch (err: any) {
      toast.error('Failed to update Contact information')
      return rejectWithValue(err.response?.data)
    }
  }
)

export const deleteBasicInfo = createAsyncThunk(
  'profile/deleteBasicInfo',
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`${baseUrl}/api/user/profile/basic-info/${id}`)
      toast.success('Basic info deleted')
      return id
    } catch (err: any) {
      toast.error('Failed to delete basic info')
      return rejectWithValue(err.response?.data)
    }
  }
)
export const uploadProfileImage = createAsyncThunk(
  'profile/uploadProfileImage',
  async (file: File, { rejectWithValue }) => {
    try {
      const formData = new FormData()
      formData.append('profileImage', file)

      const response = await axiosInstance.post(
        `${baseUrl}/api/user/profile/profile-img`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      toast.success('Profile image uploaded successfully')
      return response.data
    } catch (error: any) {
      toast.error('Failed to upload profile image')
      return rejectWithValue(error.response?.data || 'Upload failed')
    }
  }
)
export const uploadCoverImage = createAsyncThunk(
  'profile/uploadCoverImage',
  async (file: File, { rejectWithValue }) => {
    try {
      const formData = new FormData()
      formData.append('coverImage', file)

      const response = await axiosInstance.post(
        `${baseUrl}/api/user/profile/cover-img`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      toast.success('Profile image uploaded successfully')
      return response.data
    } catch (error: any) {
      toast.error('Failed to upload profile image')
      return rejectWithValue(error.response?.data || 'Upload failed')
    }
  }
)
const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile (state, action: PayloadAction<any>) {
      state.profile = action.payload
    }
  },
  extraReducers: builder => {
    builder
      // Existing fetchFullProfile cases
      .addCase(fetchFullProfile.pending, state => {
        state.status = 'loading'
      })
      .addCase(fetchOtherOrganizations.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.otherOrganizations = action.payload
      })
      .addCase(fetchFullProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.profile = action.payload
      })
      .addCase(fetchFullProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      .addCase(uploadProfileImage.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(uploadCoverImage.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      // Work Experience Cases
      .addCase(addWorkExperience.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateWorkExperience.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateWorkExperiencePosition.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateContactInformation.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(deleteWorkExperiencePosition.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(deleteWorkExperience.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })

      // Education Details Cases
      .addCase(addEducationDetail.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(updateEducationDetail.fulfilled, (state, action) => {
        if (state.profile?.professionalDetails?.educationDetails) {
          const index =
            state.profile.professionalDetails.educationDetails.findIndex(
              (edu: any) => edu._id === action.payload._id
            )
          if (index !== -1) {
            state.profile.professionalDetails.educationDetails[index] =
              action.payload
          }
        }
        state.status = 'succeeded'
      })
      .addCase(updateBasicProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(deleteEducationDetail.fulfilled, (state, action) => {
        if (state.profile?.professionalDetails?.educationDetails) {
          state.profile.professionalDetails.educationDetails =
            state.profile.professionalDetails.educationDetails.filter(
              (edu: any) => edu._id !== action.payload
            )
        }
        state.status = 'succeeded'
      })

      .addCase(updateLanguage.fulfilled, (state, action) => {
        state.profile = action.payload.data
        state.status = 'succeeded'
      })
      .addCase(updateSkills.fulfilled, (state, action) => {
        state.profile = action.payload
        state.status = 'succeeded'
      })
      .addCase(deleteLanguage.fulfilled, (state, action) => {
        if (state.profile?.perferLanguages) {
          state.profile.perferLanguages = state.profile.perferLanguages.filter(
            (lang: any) => lang.id !== action.payload
          )
        }
        state.status = 'succeeded'
      })

      // Basic Info Cases
      .addCase(addBasicInfo.fulfilled, (state, action) => {
        if (state.profile?.profileInformation?.basicInfo) {
          state.profile.profileInformation.basicInfo.push(action.payload)
        }
        state.status = 'succeeded'
      })
      .addCase(updateBasicInfo.fulfilled, (state, action) => {
        if (state.profile?.profileInformation?.basicInfo) {
          const index = state.profile.profileInformation.basicInfo.findIndex(
            (info: any) => info.id === action.payload.id
          )
          if (index !== -1) {
            state.profile.profileInformation.basicInfo[index] = action.payload
          }
        }
        state.status = 'succeeded'
      })
      .addCase(deleteBasicInfo.fulfilled, (state, action) => {
        if (state.profile?.profileInformation?.basicInfo) {
          state.profile.profileInformation.basicInfo =
            state.profile.profileInformation.basicInfo.filter(
              (info: any) => info.id !== action.payload
            )
        }
        state.status = 'succeeded'
      })

      // Handle pending and rejected states for all async thunks
      .addMatcher(
        action => action.type.endsWith('/pending'),
        state => {
          state.status = 'loading'
        }
      )
      .addMatcher(
        action => action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed'
          // state.error = action.payload as string
        }
      )
  }
})
export const { setProfile } = profileSlice.actions
export const selectUser = (state: RootState) => state.profile
export default profileSlice.reducer
