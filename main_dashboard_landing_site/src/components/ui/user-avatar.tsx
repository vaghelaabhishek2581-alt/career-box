"use client"

import React from 'react'
import Image from 'next/image'

interface UserAvatarProps {
  name: string
  avatarUrl: string
  size?: number
  className?: string
}

export function UserAvatar({ name, avatarUrl, size = 40, className = "" }: UserAvatarProps) {
  return (
    <div className={`relative rounded-full overflow-hidden transition-transform hover:scale-105 ${className}`}>
      <img
        src={avatarUrl ? avatarUrl : '/images/avatars/no-avatar.svg'}
        alt={name}
        width={size}
        height={size}
        className="object-cover"
      />
    </div>
  )
}
