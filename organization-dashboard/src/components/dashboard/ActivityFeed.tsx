'use client';

import React from 'react';

const activities = [
  {
    id: 1,
    type: 'lead',
    description: 'New lead registered for Full Stack Development course',
    timestamp: '2 hours ago',
    icon: '👤'
  },
  {
    id: 2,
    type: 'course',
    description: 'Updated Python Programming course curriculum',
    timestamp: '4 hours ago',
    icon: '📚'
  },
  {
    id: 3,
    type: 'payment',
    description: 'Received payment for Digital Marketing course',
    timestamp: '5 hours ago',
    icon: '💰'
  },
  {
    id: 4,
    type: 'message',
    description: 'Sent follow-up message to 5 leads',
    timestamp: '6 hours ago',
    icon: '✉️'
  },
  {
    id: 5,
    type: 'review',
    description: 'New 5-star review received for Data Science course',
    timestamp: '8 hours ago',
    icon: '⭐'
  }
];

export default function ActivityFeed() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        <button className="text-sm text-blue-600 hover:text-blue-800">
          View all
        </button>
      </div>
      <div className="flow-root">
        <ul className="-mb-8">
          {activities.map((activity, activityIdx) => (
            <li key={activity.id}>
              <div className="relative pb-8">
                {activityIdx !== activities.length - 1 ? (
                  <span
                    className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="relative flex items-start space-x-3">
                  <div className="relative">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                      {activity.icon}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div>
                      <div className="text-sm text-gray-900">
                        {activity.description}
                      </div>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {activity.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
} 