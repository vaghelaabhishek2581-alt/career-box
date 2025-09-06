/* eslint-disable @typescript-eslint/no-explicit-any */
// leadSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import toast from 'react-hot-toast'
import axiosInstance from '../axiosInstance'
import { BACKEND_URL } from '@/config/constant'
// Define TypeScript interfaces for the search result response
interface College {
  id: string
  type: 'college'
  name: string
  title: string
  location: string
  image: string
  coursesCount: number
  rating: number
  collegeType: string
  nirf: string
  fees: string
  examsAccepted: string[]
  averagePackage: string
  followersCount: number
  featured: boolean
  saved: boolean
}

interface Course {
  id: string
  type: 'course'
  title: string
  image: string
  rating: number
  duration: string
  fees: string
  college: string
  collegeId: string
  nextIntake: string
  startDate: string
  averagePackage: string
  eligibility: string
  featured: boolean
  location: string
  saved: boolean
  students: number
  tags: string[]
}

interface Company {
  id: string
  type: 'company'
  name: string
  logo: string
  image: string
  location: string
  industry: string
  size: string
  founded: string
  cotype: string
  openPositions: number
  rating: number
  featured: boolean
  saved: boolean
  averagePackage: string
}

interface Exam {
  id: string
  type: 'exam'
  name: string
  title: string
  image: string
  date: string
  registrationDeadline: string
  eligibility: string
  mode: 'Online' | 'Offline' | 'Hybrid'
  location: string
  rating: number
  featured: boolean
  saved: boolean
}

interface Job {
  id: string
  type: 'job'
  title: string
  company: string
  image: string
  location: string
  salary: string
  experience: string
  jobType: string
  postedDate: string
  rating: number
  featured: boolean
  saved: boolean
}

interface Event {
  id: string
  type: 'event'
  title: string
  image: string
  location: string
  date: string
  time: string
  etype: string
  entryFee: string
  attendees: number
  status: 'Upcoming' | 'Live' | 'Ended'
  rating: number
  featured: boolean
  saved: boolean
}

interface Product {
  id: string
  type: 'product'
  name: string
  image: string
  price: number
  originalPrice: number
  brand: string
  category: string
  inStock: boolean
  reviewCount: number
  rating: number
  featured: boolean
  saved: boolean
}

interface Service {
  id: string
  type: 'service'
  title: string
  image: string
  location: string
  category: string
  startingPrice: number
  duration: string
  experience: string
  reviewCount: number
  rating: number
  featured: boolean
  saved: boolean
}

interface People {
  id: string
  type: 'people'
  name: string
  title: string
  company: string
  location: string
  image: string
  rating: number
  featured: boolean
  connections: number
  mutualConnections: number
  skills: string[]
  saved: boolean
}

interface SearchResult {
  colleges?: College[]
  courses?: Course[]
  companies?: Company[]
  exams?: Exam[]
  jobs?: Job[]
  events?: Event[]
  products?: Product[]
  services?: Service[]
  people?: People[]
}

// Defining initial state structure
interface SearchState {
  searchResult: ApiSearchResult | null
  searchSuggestions: {
    suggestions: {
      type: string
      name: string
    }[]
  }
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: SearchState = {
  searchResult: null,
  searchSuggestions: {
    suggestions: []
  },
  status: 'idle',
  error: null
}
interface ApiSearchResult {
  exactMatch: { type: string; data: any[] }[]
  relatedMatch: { type: string; data: any[] }[]
  filters: any // You can create a more specific type for filters if needed
}

interface SearchState {
  searchResult: ApiSearchResult | null // Changed to allow null initial state
  // ... other state properties
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}
export const getSearchSuggestions = createAsyncThunk<any>(
  'search/getSearchSuggestions',
  async (searchQuery: any, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get<{
        suggestions: { type: string; name: string }[]
      }>(`${BACKEND_URL}/api/search/suggestion?search=${searchQuery}`)
      return response.data.suggestions
    } catch (error: any) {
      const errorMessage = error.response.data
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)
export const getSearch: any = createAsyncThunk<ApiSearchResult>( // Set the return type here
  'search/getSearch',
  async (searchData: any, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post<{ data: ApiSearchResult }>(
        `${BACKEND_URL}/api/search`,
        searchData
      )
      return response.data.data // Return the nested data object
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'An unknown error occurred'
      toast.error(errorMessage)
      return rejectWithValue(errorMessage)
    }
  }
)
// Creating the lead slice with reducers and extraReducers for async actions
const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
    builder
      .addCase(getSearch.pending, state => {
        state.status = 'loading'
      })
      .addCase(
        getSearch.fulfilled,
        (state, action: PayloadAction<ApiSearchResult>) => {
          // Use the new interface here
          state.status = 'succeeded'
          state.searchResult = action.payload // The payload is now the complete object
        }
      )
      .addCase(getSearch.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) || 'Failed to fetch search results'
      })
      .addCase(getSearchSuggestions.pending, state => {
        state.status = 'loading' // Setting status to loading during API call
      })
      .addCase(getSearchSuggestions.fulfilled, (state, action) => {
        state.status = 'succeeded' // Marking API call as successful
        state.searchSuggestions = action.payload // Storing returned search suggestions
      })
      .addCase(getSearchSuggestions.rejected, (state, action) => {
        state.status = 'failed' // Marking API call as failed
        state.error =
          action.error.message || 'Failed to fetch search suggestions' // Storing error message
      })
  }
})

// Exporting the reducer
export default searchSlice.reducer
// Selector function to get search data from state
export const selectSearch = (state: RootState & { search: SearchState }) =>
  state.search.searchResult
export const selectSearchSuggestions = (
  state: RootState & { search: SearchState }
) => state.search.searchSuggestions
