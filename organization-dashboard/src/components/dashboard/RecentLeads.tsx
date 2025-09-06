'use client';

import React from 'react';

const leads = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul.s@example.com',
    course: 'Full Stack Development',
    status: 'New',
    date: '2024-03-11'
  },
  {
    id: 2,
    name: 'Priya Patel',
    email: 'priya.p@example.com',
    course: 'Digital Marketing',
    status: 'Contacted',
    date: '2024-03-10'
  },
  {
    id: 3,
    name: 'Amit Kumar',
    email: 'amit.k@example.com',
    course: 'Data Science',
    status: 'Interested',
    date: '2024-03-10'
  },
  {
    id: 4,
    name: 'Sneha Gupta',
    email: 'sneha.g@example.com',
    course: 'UI/UX Design',
    status: 'New',
    date: '2024-03-09'
  }
];

const statusColors = {
  New: 'bg-blue-100 text-blue-800',
  Contacted: 'bg-yellow-100 text-yellow-800',
  Interested: 'bg-green-100 text-green-800'
};

export default function RecentLeads() {
  return (
    <div className="overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Leads</h2>
        <a href="/dashboard/leads" className="text-sm text-blue-600 hover:text-blue-800">
          View all
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Course
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                      <div className="text-sm text-gray-500">{lead.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{lead.course}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[lead.status as keyof typeof statusColors]}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {lead.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 