'use client';

import React, { useState } from 'react';
import BusinessLayout from '../../components/layouts/AdminLayout';
import {
  CalendarIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
  TrashIcon,
  PencilIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

// Example data - Replace with actual API data
const events = [
  {
    id: 1,
    title: 'Course Launch Meeting',
    start: '2024-03-20 10:00',
    end: '2024-03-20 11:30',
    location: 'Conference Room A',
    attendees: ['John Doe', 'Jane Smith', 'Mike Johnson'],
    type: 'Meeting',
    status: 'Scheduled',
    description: 'Planning meeting for the new course launch',
  },
  {
    id: 2,
    title: 'Student Orientation',
    start: '2024-03-20 14:00',
    end: '2024-03-20 16:00',
    location: 'Main Hall',
    attendees: ['All New Students'],
    type: 'Event',
    status: 'Confirmed',
    description: 'Orientation session for new students',
  },
  {
    id: 3,
    title: 'Team Training',
    start: '2024-03-21 09:00',
    end: '2024-03-21 12:00',
    location: 'Training Room',
    attendees: ['Training Team'],
    type: 'Training',
    status: 'Pending',
    description: 'Team training session on new features',
  },
  {
    id: 4,
    title: 'Client Meeting',
    start: '2024-03-21 15:00',
    end: '2024-03-21 16:00',
    location: 'Virtual Meeting',
    attendees: ['Client Team'],
    type: 'Meeting',
    status: 'Confirmed',
    description: 'Quarterly review meeting with client',
  },
  {
    id: 5,
    title: 'Course Content Review',
    start: '2024-03-22 11:00',
    end: '2024-03-22 13:00',
    location: 'Content Room',
    attendees: ['Content Team'],
    type: 'Review',
    status: 'Scheduled',
    description: 'Review of new course content',
  },
];

const eventTypes = [
  'All Types',
  'Meeting',
  'Event',
  'Training',
  'Review',
  'Other',
];

const statuses = [
  'All Status',
  'Scheduled',
  'Confirmed',
  'Pending',
  'Cancelled',
  'Completed',
];

const CalendarPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [view, setView] = useState('week'); // 'day', 'week', 'month'

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return CheckCircleIcon;
      case 'Scheduled':
        return InformationCircleIcon;
      case 'Pending':
        return ExclamationCircleIcon;
      case 'Cancelled':
        return XCircleIcon;
      case 'Completed':
        return CheckCircleIcon;
      default:
        return InformationCircleIcon;
    }
  };

  return (
    <BusinessLayout>
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
              <p className="text-gray-600 mt-1">Manage your events and schedules</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2">
                <PlusIcon className="w-5 h-5" />
                Add Event
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200">
                Export Calendar
              </button>
            </div>
          </div>

          {/* Calendar Controls */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900">March 20, 2024</h2>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <ChevronRightIcon className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <div className="flex-1 flex justify-center gap-2">
                <button
                  className={`px-4 py-2 rounded-lg ${
                    view === 'day' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                  onClick={() => setView('day')}
                >
                  Day
                </button>
                <button
                  className={`px-4 py-2 rounded-lg ${
                    view === 'week' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                  onClick={() => setView('week')}
                >
                  Week
                </button>
                <button
                  className={`px-4 py-2 rounded-lg ${
                    view === 'month' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                  onClick={() => setView('month')}
                >
                  Month
                </button>
              </div>
              <div className="flex gap-4">
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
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
              </div>
            </div>
          </div>

          {/* Calendar View */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="grid grid-cols-7 gap-px bg-gray-200">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="bg-gray-50 p-2 text-center text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-px bg-gray-200">
              {Array.from({ length: 35 }).map((_, index) => (
                <div key={index} className="bg-white p-2 min-h-[120px]">
                  <div className="text-sm font-medium text-gray-900">{index + 1}</div>
                  <div className="mt-1 space-y-1">
                    {events
                      .filter((event) => {
                        const eventDate = new Date(event.start).getDate();
                        return eventDate === index + 1;
                      })
                      .map((event) => {
                        const StatusIcon = getStatusIcon(event.status);
                        return (
                          <div
                            key={event.id}
                            className="p-1 rounded bg-blue-50 border border-blue-100"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-blue-800">{event.title}</span>
                              <div className="flex items-center gap-1">
                                <button className="text-gray-400 hover:text-blue-600">
                                  <PencilIcon className="w-3 h-3" />
                                </button>
                                <button className="text-gray-400 hover:text-red-600">
                                  <TrashIcon className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center text-xs text-blue-600 mt-1">
                              <ClockIcon className="w-3 h-3 mr-1" />
                              {new Date(event.start).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </div>
                            <div className="flex items-center text-xs text-blue-600">
                              <MapPinIcon className="w-3 h-3 mr-1" />
                              {event.location}
                            </div>
                          </div>
                        );
                      })}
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

export default CalendarPage;
