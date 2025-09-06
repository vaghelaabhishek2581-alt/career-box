import React from 'react'
import Link from 'next/link'
import { 
  Users, 
  Bookmark, 
  GraduationCap, 
  Settings, 
  ChevronRight 
} from 'lucide-react'
import { QuickLink } from '@/types/user'


export const QuickLinksSection: React.FC = () => {
  const quickLinks: QuickLink[] = [
    { text: "My Network", href: "/network", icon: Users },
    { text: "Saved Posts", href: "/saved", icon: Bookmark },
    { text: "My Courses", href: "/courses", icon: GraduationCap },
    { text: "Settings", href: "/settings", icon: Settings },
  ]

  return (
      <div className="cardStyle p-[15px] lg:p-[20px] space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-blue-500">Quick Links</h2>
      </div>
      <nav className="space-y-1">
        {quickLinks.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors group"
          >
            <span className="flex items-center gap-2">
              <link.icon className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
              {link.text}
            </span>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
          </Link>
        ))}
      </nav>
    </div>
  )
}
