// store.ts
import { configureStore } from '@reduxjs/toolkit'
import leadReducer from './slices/leadSlice'
import userReducer from './slices/userSlice'
import accountSettingReducer from './slices/accountSettingsSlice'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import organizationReducer from './slices/organizationSlice'
import organizationCourseReducer from './slices/organizationCourseSlice'
// Configuring the Redux store with reducers
const store = configureStore({
  reducer: {
    lead: leadReducer, // Adding lead reducer to store
    user: userReducer,
    account: accountSettingReducer,
    organizationCourse: organizationCourseReducer,
    organization: organizationReducer
  }
})

// Exporting the store instance
export default store

// Defining RootState and AppDispatch types for better TypeScript support
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
// export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
// export const useAppSelector = useSelector.withTypes<RootState>()

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
