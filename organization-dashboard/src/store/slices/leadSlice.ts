/* eslint-disable @typescript-eslint/no-explicit-any */
// leadSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import toast from 'react-hot-toast'
import axiosInstance from '../axiosInstance'
import { API_URL } from '@/config/constants'
// Defining interface for Lead data
interface Lead {
  fullName: string
  email: string
  phone: string
  fieldOfInterest: string
  isAgreed: boolean
}

// Defining initial state structure
interface LeadState {
  lead: Lead | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: LeadState = {
  lead: null,
  status: 'idle',
  error: null
}

export const createLead = createAsyncThunk<Lead, Lead>(
  'lead/createLead',
  async (leadData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post<Lead>(
        `${API_URL}/api/auth/lead`,
        leadData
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

// Creating the lead slice with reducers and extraReducers for async actions
const leadSlice = createSlice({
  name: 'lead',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(createLead.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(createLead.fulfilled, (state, action: PayloadAction<Lead>) => {
        state.status = 'succeeded' // Marking API call as successful
        state.lead = action.payload // Storing returned lead data
      })
      .addCase(createLead.rejected, state => {
        state.status = 'failed' // Marking API call as failed
      })
  }
})

// Exporting the reducer
export default leadSlice.reducer
// Selector function to get lead data from state
export const selectLead = (state: RootState) => (state.lead as any).lead
