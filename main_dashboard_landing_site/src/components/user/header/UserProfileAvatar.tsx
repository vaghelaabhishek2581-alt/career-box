"use client"

import React, { useState } from "react"
import Image from "next/image"
import { useAppSelector } from "@/store/store"
import { selectUser } from "@/store/slices/profileSlice"
import { UserCircle } from "lucide-react"

interface UserProfileAvatarProps {
  onClick: () => void
  isOpen: boolean
}

export default function UserProfileAvatar({ onClick, isOpen }: UserProfileAvatarProps) {
  const { profile } = useAppSelector(selectUser)
  const [imageError, setImageError] = useState(false)

  const firstName = profile?.profileInformation?.basicProfile?.firstName || ''
  const lastName = profile?.profileInformation?.basicProfile?.lastName || ''

  // Use UI Avatars as fallback if no profile image or if image fails to load
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    `${firstName} ${lastName}`
  )}&background=random&color=fff&size=128`

  const profileImage = !imageError && profile?.profileImage
    ? profile.profileImage
    : fallbackAvatar

  return (
    <button
      onClick={onClick}
      className={`relative flex items-center justify-center w-14 h-14 rounded-full overflow-hidden border-2 transition-colors duration-200 ${
        isOpen 
          ? "border-indigo-100" 
          : "border-gray-200 hover:border-indigo-200"
      }`}
    >
      <div className="relative w-full h-full bg-gray-100">
        {!firstName && !lastName ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <UserCircle className="w-6 h-6 text-gray-400" />
          </div>
        ) : (
          <Image
            src={profileImage}
            alt={`${firstName} ${lastName}`}
            layout="fill"
            objectFit="cover"
            className="rounded-full"
            priority
            onError={() => setImageError(true)}
          />
        )}
      </div>
    </button>
  )
}
