'use client';

import React from 'react';

const features = [
  'Unlimited Lead Generation',
  'Advanced Analytics',
  'Priority Support',
  'Custom Branding',
  'API Access'
];

export default function SubscriptionStatus() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Subscription Status</h2>
        <p className="text-sm text-gray-500">Your current plan and features</p>
      </div>

      <div className="p-4 bg-blue-50 rounded-lg mb-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm font-medium text-blue-800">Premium Plan</p>
            <p className="text-xs text-blue-600">Active until Apr 2024</p>
          </div>
          <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
            Active
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-900">Included Features:</p>
        {features.map((feature, index) => (
          <div key={index} className="flex items-center">
            <svg
              className="h-4 w-4 text-green-500 mr-2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-sm text-gray-600">{feature}</span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          Upgrade Plan
        </button>
      </div>
    </div>
  );
} 