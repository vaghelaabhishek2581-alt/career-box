import React from 'react'

export const UserDetailsSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
      {/* Cover image skeleton */}
      <div className="h-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-t-xl" />
      
      {/* Profile section */}
      <div className="px-6 pt-4 pb-6">
        {/* Profile picture skeleton */}
        <div className="relative -mt-16 mb-4">
          <div className="w-32 h-32 rounded-full bg-gray-300 dark:bg-gray-600 animate-pulse" />
        </div>
        
        {/* Name and title */}
        <div className="space-y-4">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
          <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
          <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
        </div>
      </div>
    </div>
  )
}

export const AboutSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
      <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      <div className="space-y-2">
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      </div>
    </div>
  )
}

export const SkillsSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
      <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      <div className="flex flex-wrap gap-2">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-8 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-full" />
        ))}
      </div>
    </div>
  )
}

export const ExperienceSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-6">
      <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      {[...Array(2)].map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg" />
            <div className="space-y-2 flex-1">
              <div className="h-5 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
            </div>
          </div>
          <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
        </div>
      ))}
    </div>
  )
}

export const EducationSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-6">
      <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      {[...Array(2)].map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg" />
            <div className="space-y-2 flex-1">
              <div className="h-5 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
            </div>
          </div>
          <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
        </div>
      ))}
    </div>
  )
}

export const LanguageSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
      <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
            <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
          </div>
        ))}
      </div>
    </div>
  )
}

export const CompletionSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
      <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      <div className="space-y-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center space-x-3">
            <div className="h-5 w-5 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
            <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
          </div>
        ))}
      </div>
    </div>
  )
}

export const PeopleYouMayKnowSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
      <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-full" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
              <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 