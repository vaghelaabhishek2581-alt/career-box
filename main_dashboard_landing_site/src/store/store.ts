// store.ts
import { configureStore } from '@reduxjs/toolkit'
import leadReducer from './slices/leadSlice'
import businessReducer from './slices/businessSlice'
import userReducer from './slices/userSlice'
import accountSettingReducer from './slices/accountSettingsSlice'
import intituteReducer from './slices/instituteSlice'
import { useDispatch, useSelector } from 'react-redux'
import profileReducer from './slices/profileSlice'
import searchReducer from './slices/searchSlice'
// Configuring the Redux store with reducers
const store = configureStore({
  reducer: {
    lead: leadReducer, // Adding lead reducer to store
    business: businessReducer,
    institute: intituteReducer,
    user: userReducer,
    account: accountSettingReducer,
    profile: profileReducer,
    search: searchReducer
  }
})

// Exporting the store instance
export default store

// Defining RootState and AppDispatch types for better TypeScript support
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
