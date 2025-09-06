"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  User, Lock, Shield, MapPin, CreditCard, Bell, Activity, Gift, 
  ChevronRight, Sparkles, Zap 
} from "lucide-react"
import Header from "@/components/user/UserHeader"
import type React from "react"

const menuItems = [
  {
    title: "Account Preferences",
    icon: User,
    href: "/user/settings",
    description: "Personalize your profile and settings"
  },
  {
    title: "Password & Security",
    icon: Lock,
    href: "/user/settings/security",
    description: "Protect your account with strong security"
  },
  {
    title: "Privacy Settings",
    icon: Shield,
    href: "/user/settings/privacy",
    description: "Control your data and visibility"
  },
  {
    title: "Addresses",
    icon: MapPin,
    href: "/user/settings/addresses",
    description: "Manage your personal and professional locations"
  },
  {
    title: "Payments & Subscriptions",
    icon: CreditCard,
    href: "/user/settings/payments",
    description: "Handle billing and subscription details"
  },
  {
    title: "Notifications",
    icon: Bell,
    href: "/user/settings/notifications",
    description: "Customize your alert preferences"
  },
  {
    title: "Activity Log",
    icon: Activity,
    href: "/user/settings/activity",
    description: "Track and review your account activities"
  }
]

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen">
      <Header />

      <div className="mx-auto px-4 py-8 max-w-[1400px]">
        <div className="grid lg:grid-cols-[280px,1fr] gap-8">
          {/* Settings Sidebar */}
          <div className="space-y-6">
            {/* Settings Navigation */}
            <div className="overflow-hidden rounded-[16px] border border-blue-400 bg-white hover:shadow-md">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-5">
                <div className="flex items-center space-x-3">
                  <Zap className="h-6 w-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Account Settings</h2>
                </div>
              </div>
              
              <nav className="py-4">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`
                        group flex items-center justify-between px-6 py-4
                        ${isActive 
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800 border-l-4 border-transparent'}
                      `}
                    >
                      <div className="flex items-center space-x-4">
                        <item.icon 
                          className={`
                            w-5 h-5 
                            ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}
                          `} 
                        />
                        <div>
                          <span className="text-sm font-medium">{item.title}</span>
                          {/* <p className="mt-1 text-xs text-gray-400 group-hover:text-gray-500">
                            {item.description}
                          </p> */}
                        </div>
                      </div>
                      {isActive && (
                        <ChevronRight 
                          className="h-5 w-5 text-blue-600 opacity-0 transition-opacity group-hover:opacity-100" 
                        />
                      )}
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Premium Upgrade Card */}
            <div className="relative overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-indigo-50 p-6 shadow-lg">
              <div className="absolute top-0 right-0 opacity-20">
                <Sparkles className="h-32 w-32 text-purple-300" />
              </div>
              <div className="relative z-10">
                <div className="mb-4 flex items-center space-x-3">
                  <Gift className="h-6 w-6 text-purple-600" />
                  <h3 className="text-lg font-medium text-purple-800">Upgrade to Premium</h3>
                </div>
                <p className="mb-4 text-sm text-gray-600">
                  Unlock exclusive features and take your profile to the next level.
                </p>
                <Link 
                  href="/"
                  className="
                    inline-flex items-center justify-center 
                    bg-gradient-to-r from-purple-600 to-indigo-500 
                    text-white px-4 py-2 rounded-full 
                    text-sm font-medium
                    shadow-lg shadow-purple-500/30 
                    hover:shadow-xl hover:shadow-purple-500/40
                    hover:scale-105
                    group
                  "
                >
                  Go Premium
                  <ChevronRight 
                    className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" 
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="cardStyle min-h-[calc(100vh-200px)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
