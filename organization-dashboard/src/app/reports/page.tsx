'use client';

import React, { useState } from 'react';
import { 
  ChartBarIcon,
  DocumentTextIcon,
  CalendarIcon,
  ArrowDownTrayIcon,
  FunnelIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import BusinessLayout from '@/components/layouts/BusinessLayout';

// Sample reports data - In real app, this would come from an API
const reportsData = {
  summary: {
    totalStudents: 1250,
    activeCourses: 45,
    totalRevenue: 250000,
    completionRate: 85
  },
  reports: [
    {
      id: 1,
      title: 'Student Performance Report',
      description: 'Track student progress and completion rates across courses',
      category: 'Academic',
      lastGenerated: '2024-03-15',
      schedule: 'Weekly',
      icon: AcademicCapIcon
    },
    {
      id: 2,
      title: 'Revenue Analysis',
      description: 'Detailed breakdown of revenue by course and subscription',
      category: 'Financial',
      lastGenerated: '2024-03-14',
      schedule: 'Monthly',
      icon: CurrencyDollarIcon
    },
    {
      id: 3,
      title: 'Student Demographics',
      description: 'Analysis of student demographics and enrollment trends',
      category: 'Analytics',
      lastGenerated: '2024-03-13',
      schedule: 'Quarterly',
      icon: UserGroupIcon
    },
    {
      id: 4,
      title: 'Course Performance',
      description: 'Course completion rates and student satisfaction metrics',
      category: 'Academic',
      lastGenerated: '2024-03-12',
      schedule: 'Monthly',
      icon: ChartBarIcon
    },
    {
      id: 5,
      title: 'Marketing Campaign ROI',
      description: 'ROI analysis of marketing campaigns and lead generation',
      category: 'Marketing',
      lastGenerated: '2024-03-11',
      schedule: 'Monthly',
      icon: GlobeAltIcon
    },
    {
      id: 6,
      title: 'Business Operations',
      description: 'Operational metrics and resource utilization',
      category: 'Operations',
      lastGenerated: '2024-03-10',
      schedule: 'Weekly',
      icon: BuildingOfficeIcon
    }
  ],
  categories: [
    { id: 'all', name: 'All Reports' },
    { id: 'academic', name: 'Academic' },
    { id: 'financial', name: 'Financial' },
    { id: 'analytics', name: 'Analytics' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'operations', name: 'Operations' }
  ],
  schedules: [
    { id: 'all', name: 'All Schedules' },
    { id: 'daily', name: 'Daily' },
    { id: 'weekly', name: 'Weekly' },
    { id: 'monthly', name: 'Monthly' },
    { id: 'quarterly', name: 'Quarterly' }
  ]
};

export default function ReportsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSchedule, setSelectedSchedule] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = reportsData.reports.filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.category.toLowerCase() === selectedCategory;
    const matchesSchedule = selectedSchedule === 'all' || report.schedule.toLowerCase() === selectedSchedule;
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSchedule && matchesSearch;
  });

  return (
    <BusinessLayout>
      <div className="page-container pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
              <p className="text-gray-600 mt-1">Generate and view business reports</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <DocumentTextIcon className="w-5 h-5" />
              Generate Report
            </button>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <UserGroupIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Students</p>
                  <p className="text-2xl font-semibold text-gray-900">{reportsData.summary.totalStudents}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <AcademicCapIcon className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Active Courses</p>
                  <p className="text-2xl font-semibold text-gray-900">{reportsData.summary.activeCourses}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <CurrencyDollarIcon className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-semibold text-gray-900">${reportsData.summary.totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <ChartBarIcon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Completion Rate</p>
                  <p className="text-2xl font-semibold text-gray-900">{reportsData.summary.completionRate}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="col-span-1 md:col-span-2">
                <input
                  type="text"
                  placeholder="Search reports..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {reportsData.categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedSchedule}
                  onChange={(e) => setSelectedSchedule(e.target.value)}
                >
                  {reportsData.schedules.map(schedule => (
                    <option key={schedule.id} value={schedule.id}>{schedule.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <div key={report.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-lg font-medium text-gray-900">{report.title}</h3>
                        <p className="text-sm text-gray-500">{report.category}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <ArrowDownTrayIcon className="w-5 h-5" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <FunnelIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{report.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      <span>{report.schedule}</span>
                    </div>
                    <span>Last generated: {report.lastGenerated}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
} 