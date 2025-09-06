"use client"

import Link from "next/link"
import { Globe, Bookmark, MessageSquare, Bell } from "lucide-react"
import NotificationBadge from "../NotificationBadge"

interface NavbarItemsProps {
  messageCount: number
  notificationCount: number
}

export default function NavbarItems({ messageCount, notificationCount }: NavbarItemsProps) {
  return (
    <nav className="flex items-center space-x-1">
      <Link
        href="/user/explore"
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
      >
        <Globe className="h-5 w-5" />
      </Link>
      <Link
        href="/user/preferences"
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
      >
        <Bookmark className="h-5 w-5" />
      </Link>
      <Link
        href="/user/messages"
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative"
      >
        <MessageSquare className="h-5 w-5" />
        {messageCount > 0 && (
          <NotificationBadge count={messageCount} />
        )}
      </Link>
      <Link
        href="/user/notifications"
        className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative"
      >
        <Bell className="h-5 w-5" />
        {notificationCount > 0 && (
          <NotificationBadge count={notificationCount} />
        )}
      </Link>
    </nav>
  )
}
