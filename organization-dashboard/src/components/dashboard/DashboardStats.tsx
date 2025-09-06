'use client';

import React from 'react';

const stats = [
  {
    name: 'Total Leads',
    value: '2,651',
    change: '+12.5%',
    changeType: 'positive'
  },
  {
    name: 'Active Courses',
    value: '24',
    change: '+4.3%',
    changeType: 'positive'
  },
  {
    name: 'Revenue',
    value: '₹1.2M',
    change: '+18.2%',
    changeType: 'positive'
  },
  {
    name: 'Conversion Rate',
    value: '4.3%',
    change: '-0.8%',
    changeType: 'negative'
  }
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="px-4 py-5 bg-white rounded-lg shadow-sm"
        >
          <dt className="text-sm font-medium text-gray-500 truncate">
            {stat.name}
          </dt>
          <dd className="mt-1">
            <div className="flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">
                {stat.value}
              </p>
              <p
                className={`ml-2 text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {stat.change}
              </p>
            </div>
          </dd>
        </div>
      ))}
    </div>
  );
} 