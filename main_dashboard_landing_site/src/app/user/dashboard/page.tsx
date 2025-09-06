"use client"

import UserHeader from "@/components/user/UserHeader"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <UserHeader />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-medium text-gray-900">User Dashboard</h1>
      </main>
    </div>
  )
}
