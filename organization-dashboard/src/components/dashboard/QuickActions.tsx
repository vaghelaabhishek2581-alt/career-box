'use client';

import React from 'react';
import Link from 'next/link';
import { 
  UserGroupIcon,
  ChartBarIcon,
  AcademicCapIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

const quickActions = [
  {
    name: 'Manage Leads',
    description: 'View and manage your leads, track status, and follow up.',
    href: '/leads',
    icon: UserGroupIcon,
  },
  {
    name: 'Campaign Analytics',
    description: 'Track campaign performance and ROI metrics.',
    href: '/campaigns',
    icon: ChartBarIcon,
  },
  {
    name: 'Course Management',
    description: 'Add and manage your courses and programs.',
    href: '/courses',
    icon: AcademicCapIcon,
  },
  {
    name: 'Settings',
    description: 'Configure your business profile and preferences.',
    href: '/settings',
    icon: Cog6ToothIcon,
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {quickActions.map((action) => (
        <Link key={action.name} href={action.href} className="group">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-blue-600 transition-all duration-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-all duration-200">
              <action.icon className="w-6 h-6 text-blue-600 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.name}</h3>
            <p className="text-gray-600">{action.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
} 