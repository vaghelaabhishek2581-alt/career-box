'use client';

import React, { useState } from 'react';
import BusinessLayout from '../../components/layouts/AdminLayout';
import {
  BellIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XCircleIcon,
  TrashIcon,
  CheckIcon,
  UserIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ChatBubbleLeftIcon
} from '@heroicons/react/24/outline';

// Example data - Replace with actual API data
const notifications = [
  {
    id: 1,
    title: 'New Student Enrollment',
    message: 'John Doe has enrolled in "Web Development Fundamentals" course',
    type: 'success',
    timestamp: '2024-03-20 14:30',
    read: false,
    category: 'Enrollment',
  },
  {
    id: 2,
    title: 'Payment Received',
    message: 'Payment of $99.99 received from Jane Smith for course "Digital Marketing"',
    type: 'success',
    timestamp: '2024-03-20 13:45',
    read: true,
    category: 'Payment',
  },
  {
    id: 3,
    title: 'Course Update',
    message: 'New lesson added to "Data Science Basics" course',
    type: 'info',
    timestamp: '2024-03-20 12:20',
    read: false,
    category: 'Course',
  },
  {
    id: 4,
    title: 'System Alert',
    message: 'High server load detected. Please check system resources.',
    type: 'warning',
    timestamp: '2024-03-20 11:15',
    read: true,
    category: 'System',
  },
  {
    id: 5,
    title: 'New Message',
    message: 'New support ticket received from Mike Johnson',
    type: 'info',
    timestamp: '2024-03-20 10:30',
    read: false,
    category: 'Support',
  },
];

const categories = [
  'All Categories',
  'Enrollment',
  'Payment',
  'Course',
  'System',
  'Support',
];

const types = [
  'All Types',
  'Success',
  'Info',
  'Warning',
  'Error',
];

const NotificationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [dateRange, setDateRange] = useState('all');

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'info':
        return 'bg-blue-100 text-blue-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success':
        return CheckCircleIcon;
      case 'info':
        return InformationCircleIcon;
      case 'warning':
        return ExclamationCircleIcon;
      case 'error':
        return XCircleIcon;
      default:
        return InformationCircleIcon;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Enrollment':
        return UserIcon;
      case 'Payment':
        return CurrencyDollarIcon;
      case 'Course':
        return AcademicCapIcon;
      case 'System':
        return DocumentTextIcon;
      case 'Support':
        return ChatBubbleLeftIcon;
      default:
        return BellIcon;
    }
  };

  return (
    <BusinessLayout>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
              <p className="text-gray-600 mt-1">Manage system notifications and alerts</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2">
                <CheckIcon className="w-5 h-5" />
                Mark All as Read
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200">
                Clear All
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <BellIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search notifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications List */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200">
              {notifications.map((notification) => {
                const TypeIcon = getTypeIcon(notification.type);
                const CategoryIcon = getCategoryIcon(notification.category);
                return (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-gray-50 ${!notification.read ? 'bg-blue-50' : ''}`}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <TypeIcon className={`w-6 h-6 ${getTypeColor(notification.type).split(' ')[1]}`} />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CategoryIcon className="w-4 h-4 text-gray-400 mr-2" />
                            <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">{notification.timestamp}</span>
                            <button className="text-gray-400 hover:text-red-600">
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
};

export default NotificationsPage;
