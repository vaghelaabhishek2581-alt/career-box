import MainHeader from '@/components/ui/main-title'
import React from 'react'
import { FaGraduationCap, FaCalendarAlt, FaFileAlt, FaQuestionCircle } from 'react-icons/fa'
export default function QuickLinksSection() {
  const quickLinks = [
    {
      title: 'Apply Now',
      description: 'Start your application process',
      icon: FaGraduationCap,
      href: '/apply'
    },
    {
      title: 'Admission Calendar',
      description: 'Important dates and deadlines',
      icon: FaCalendarAlt,
      href: '/admission-calendar'
    },
    {
      title: 'Download Brochure',
      description: 'Get detailed information',
      icon: FaFileAlt,
      href: '/brochure'
    },
    {
      title: 'FAQ',
      description: 'Frequently asked questions',
      icon: FaQuestionCircle,
      href: '/faq'
    }
  ]
  return (
    <div className="p-[30px]">
      <MainHeader klass="cardHeading" title="Quick Links"></MainHeader>
      <div className="grid grid-cols-1 gap-4">
        {quickLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors cardStyle"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-lg">
              <link.icon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <MainHeader klass="cardHeading" title={link.title}></MainHeader>
              <p className="text-sm text-gray-600">{link.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
} 