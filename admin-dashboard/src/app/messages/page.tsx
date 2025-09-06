'use client';

import React, { useState } from 'react';
import BusinessLayout from '../../components/layouts/AdminLayout';
import {
  PaperAirplaneIcon,
  TrashIcon,
  StarIcon,
  StarIcon as StarIconSolid,
  MagnifyingGlassIcon,
  FunnelIcon,
  UserIcon,
  EnvelopeIcon,
  ClockIcon,

} from '@heroicons/react/24/outline';

// Example data - Replace with actual API data
const messages = [
  {
    id: 1,
    sender: 'John Doe',
    email: 'john.doe@example.com',
    subject: 'Course Registration Query',
    preview: 'I would like to know more about the course registration process...',
    timestamp: '2024-03-20 14:30',
    read: false,
    starred: false,
    priority: 'High',
  },
  {
    id: 2,
    sender: 'Jane Smith',
    email: 'jane.smith@example.com',
    subject: 'Payment Issue',
    preview: 'I am having trouble processing my payment for the course...',
    timestamp: '2024-03-20 13:45',
    read: true,
    starred: true,
    priority: 'High',
  },
  {
    id: 3,
    sender: 'Mike Johnson',
    email: 'mike.j@example.com',
    subject: 'Course Content Feedback',
    preview: 'The course content is excellent, but I have a few suggestions...',
    timestamp: '2024-03-20 12:20',
    read: true,
    starred: false,
    priority: 'Medium',
  },
  {
    id: 4,
    sender: 'Sarah Wilson',
    email: 'sarah.w@example.com',
    subject: 'Technical Support',
    preview: 'I am unable to access the course materials...',
    timestamp: '2024-03-20 11:15',
    read: false,
    starred: false,
    priority: 'High',
  },
  {
    id: 5,
    sender: 'David Brown',
    email: 'david.b@example.com',
    subject: 'Partnership Inquiry',
    preview: 'We are interested in partnering with your platform...',
    timestamp: '2024-03-20 10:30',
    read: true,
    starred: true,
    priority: 'Medium',
  },
];

const priorities = [
  'All Priorities',
  'High',
  'Medium',
  'Low',
];

const statuses = [
  'All Status',
  'Unread',
  'Read',
  'Starred',
];

const MessagesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All Priorities');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [dateRange, setDateRange] = useState('all');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <BusinessLayout>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
              <p className="text-gray-600 mt-1">Manage your communications</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2">
                <PaperAirplaneIcon className="w-5 h-5" />
                New Message
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200">
                Bulk Actions
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {priorities.map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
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
                <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
                  <FunnelIcon className="w-5 h-5" />
                  More Filters
                </button>
              </div>
            </div>
          </div>

          {/* Messages List */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-4 hover:bg-gray-50 ${!message.read ? 'bg-blue-50' : ''}`}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <UserIcon className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <p className="text-sm font-medium text-gray-900">{message.sender}</p>
                          <span className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(message.priority)}`}>
                            {message.priority}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{message.timestamp}</span>
                          <button className="text-gray-400 hover:text-yellow-600">
                            {message.starred ? (
                              <StarIconSolid className="w-5 h-5 text-yellow-400" />
                            ) : (
                              <StarIcon className="w-5 h-5" />
                            )}
                          </button>
                          <button className="text-gray-400 hover:text-red-600">
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm font-medium text-gray-900">{message.subject}</p>
                        <p className="text-sm text-gray-600">{message.preview}</p>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <EnvelopeIcon className="w-4 h-4 mr-1" />
                          {message.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          {message.read ? 'Read' : 'Unread'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
};

export default MessagesPage;
