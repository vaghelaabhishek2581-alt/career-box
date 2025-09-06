"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Globe, Bookmark, MessageSquare, Bell } from "lucide-react"

interface NavbarMenuProps {
  messageCount: number
  notificationCount: number
}

export default function NavbarMenu({ messageCount, notificationCount }: NavbarMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const menuItems = [
    { href: "/user/explore", icon: <Globe className="h-5 w-5" />, label: "Explore" },
    { href: "/user/preferences", icon: <Bookmark className="h-5 w-5" />, label: "Preferences" },
    { 
      href: "/user/messages", 
      icon: <MessageSquare className="h-5 w-5" />, 
      label: "Messages",
      badge: messageCount 
    },
    { 
      href: "/user/notifications", 
      icon: <Bell className="h-5 w-5" />, 
      label: "Notifications",
      badge: notificationCount 
    },
  ]

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  }

  const backdropVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.1
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.1
      }
    }
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={toggleMenu}
        className="p-2 hover:text-blue-600 hover:bg-gray-100 rounded-[16px]"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={backdropVariants}
              className="fixed inset-0  z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed top-[60px] left-0 w-72 h-[calc(100vh-60px)] bg-white dark:bg-gray-800 shadow-xl z-50 overflow-auto"
            >
              <div className="p-4">
                <Link 
                  href="/user/explore" 
                  className="block text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300 mb-6"
                  onClick={() => setIsOpen(false)}
                >
                  CareerBox
                </Link>
                <nav className="space-y-2">
                  {menuItems.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center w-full p-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center flex-1">
                        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
                          {item.icon}
                        </span>
                        <span className="ml-3 text-sm font-medium">{item.label}</span>
                      </div>
                      {item.badge && item.badge > 0 && (
                        <div className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-medium text-white bg-blue-600 dark:bg-blue-500 rounded-full">
                          {item.badge}
                        </div>
                      )}
                    </Link>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
