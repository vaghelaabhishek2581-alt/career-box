"use client"

import Link from "next/link"

export default function Logo() {
  return (
    <Link 
      href="/user/explore" 
      className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
    >
      CareerBox
    </Link>
  )
}
