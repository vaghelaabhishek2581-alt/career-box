'use client';

import React from 'react';
import { CalendarIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const upcomingEvents = [
  {
    name: 'Web Development Workshop',
    date: 'Tomorrow, 10:00 AM',
    attendees: 45,
    type: 'Workshop',
  },
  {
    name: 'Career Counseling Session',
    date: 'Dec 15, 2:00 PM',
    attendees: 12,
    type: 'Counseling',
  },
  {
    name: 'Digital Marketing Webinar',
    date: 'Dec 18, 11:00 AM',
    attendees: 89,
    type: 'Webinar',
  },
];

export default function UpcomingEvents() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
      <div className="divide-y divide-gray-100">
        {upcomingEvents.map((event) => (
          <div key={event.name} className="py-4 first:pt-0 last:pb-0">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900">{event.name}</p>
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <CalendarIcon className="w-4 h-4 mr-1" />
                  {event.date}
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                event.type === 'Workshop' ? 'bg-blue-100 text-blue-800' :
                event.type === 'Webinar' ? 'bg-green-100 text-green-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {event.type}
              </span>
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <UserGroupIcon className="w-4 h-4 mr-1" />
              {event.attendees} Attendees
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 