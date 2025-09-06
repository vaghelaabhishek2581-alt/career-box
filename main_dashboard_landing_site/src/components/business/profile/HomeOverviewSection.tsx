import React from 'react'
import { Faculty, Course, Product, Service, Job, Event, TabType } from '@/types/business'
import { FaChalkboardTeacher, FaGraduationCap, FaBox, FaCogs, FaBriefcase, FaCalendar } from 'react-icons/fa'

interface HomeOverviewSectionProps {
  faculties: Faculty[]
  courses: Course[]
  products: Product[]
  services: Service[]
  jobs: Job[]
  events: Event[]
  onTabChange: (tab: TabType) => void
}

export default function HomeOverviewSection({
  faculties,
  courses,
  products,
  services,
  jobs,
  events,
  onTabChange
}: HomeOverviewSectionProps) {
  const sections = [
    {
      title: 'Faculty / Team',
      icon: <FaChalkboardTeacher className="w-5 h-5" />,
      items: faculties?.slice(0, 3).map(faculty => ({
        id: faculty.id,
        name: faculty.name,
        subtitle: faculty.designation
      })),
      tab: 'faculty'
    },
    {
      title: 'Popular Courses',
      icon: <FaGraduationCap className="w-5 h-5" />,
      items: courses?.slice(0, 3).map(course => ({
        id: course.id,
        name: course.name,
        subtitle: course.level
      })),
      tab: 'courses'
    },
    {
      title: 'Featured Products',
      icon: <FaBox className="w-5 h-5" />,
      items: products?.slice(0, 3).map(product => ({
        id: product.id,
        name: product.name,
        subtitle: product.category
      })),
      tab: 'products'
    },
    {
      title: 'Services',
      icon: <FaCogs className="w-5 h-5" />,
      items: services?.slice(0, 3).map(service => ({
        id: service.id,
        name: service.name,
        subtitle: service.category
      })),
      tab: 'services'
    },
    {
      title: 'Latest Jobs',
      icon: <FaBriefcase className="w-5 h-5" />,
      items: jobs?.slice(0, 3).map(job => ({
        id: job.id,
        name: job.title,
        subtitle: job.department
      })),
      tab: 'jobs'
    },
    {
      title: 'Upcoming Events',
      icon: <FaCalendar className="w-5 h-5" />,
      items: events?.slice(0, 3).map(event => ({
        id: event.id,
        name: event.name,
        subtitle: new Date(event.date).toLocaleDateString()
      })),
      tab: 'events'
    }
  ]

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {sections.map((section) => (
        <div key={section.title} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-blue-600">
              {section.icon}
            </div>
            <h3 className="text-lg font-semibold">{section.title}</h3>
          </div>

          <div className="space-y-4">
            {section.items?.map((item) => (
              <div key={item.id} className="flex items-start">
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onTabChange(section.tab as TabType)}
            className="mt-4 text-blue-600 text-sm hover:underline"
          >
            View all
          </button>
        </div>
      ))}
    </div>
  )
}
