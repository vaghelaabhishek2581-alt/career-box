'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  HomeIcon, 
  UsersIcon, 
  ShoppingBagIcon, 
  AcademicCapIcon,
  ChartBarIcon,
  BellIcon,
  CogIcon,
  UserGroupIcon,
  MegaphoneIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Edit Business Page', href: '/dashboard/edit', icon: CogIcon },
  { name: 'Products & Services', href: '/dashboard/products', icon: ShoppingBagIcon },
  { name: 'Courses', href: '/dashboard/courses', icon: AcademicCapIcon },
  { name: 'Leads', href: '/dashboard/leads', icon: UsersIcon },
  { name: 'Buy Leads', href: '/dashboard/buy-leads', icon: ShoppingBagIcon },
  { name: 'Analytics', href: '/dashboard/analytics', icon: ChartBarIcon },
  { name: 'Activity', href: '/dashboard/activity', icon: BellIcon },
  { name: 'Advertisement', href: '/dashboard/ads', icon: MegaphoneIcon },
  { name: 'User Roles', href: '/dashboard/roles', icon: UserGroupIcon },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 border-b">
            <span className="text-xl font-bold text-blue-600">CareerBox Business</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center px-2 py-2 text-gray-600 rounded-lg hover:bg-gray-100 group"
              >
                <item.icon className="w-6 h-6 mr-3 text-gray-400 group-hover:text-blue-600" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-white border-b lg:px-6">
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Profile Dropdown */}
          <div className="flex items-center space-x-4">
            <button className="p-1 text-gray-400 hover:text-gray-500">
              <BellIcon className="w-6 h-6" />
            </button>
            <button className="flex items-center space-x-2">
              <img
                className="w-8 h-8 rounded-full"
                src="https://ui-avatars.com/api/?name=User"
                alt="User"
              />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
} 