"use client";

import React, { useState } from "react";
import {
  UserIcon,
  CurrencyDollarIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  UserGroupIcon,
  CogIcon,
  CalendarIcon,
  AcademicCapIcon,
  BuildingStorefrontIcon,
  WrenchScrewdriverIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

// Sample activity data - In real app, this would come from an API
const activityData = {
  activities: [
    {
      id: 1,
      type: "user",
      title: "New user registration",
      description: "John Doe registered as a new user",
      timestamp: "2024-03-15T10:30:00",
      icon: UserIcon,
      category: "User Management",
    },
    {
      id: 2,
      type: "course",
      title: "Course created",
      description: 'New course "Web Development Fundamentals" was created',
      timestamp: "2024-03-15T09:15:00",
      icon: AcademicCapIcon,
      category: "Courses",
    },
    {
      id: 3,
      type: "payment",
      title: "Payment received",
      description: "Received payment of $299.00 for course subscription",
      timestamp: "2024-03-15T08:45:00",
      icon: CurrencyDollarIcon,
      category: "Payments",
    },
    {
      id: 4,
      type: "notification",
      title: "System notification",
      description: "System maintenance scheduled for tonight",
      timestamp: "2024-03-15T08:30:00",
      icon: BellIcon,
      category: "System",
    },
    {
      id: 5,
      type: "message",
      title: "New message",
      description: "Received message from Sarah Johnson",
      timestamp: "2024-03-15T08:15:00",
      icon: ChatBubbleLeftRightIcon,
      category: "Messages",
    },
    {
      id: 6,
      type: "lead",
      title: "New lead",
      description: "New lead generated from marketing campaign",
      timestamp: "2024-03-15T07:45:00",
      icon: UserGroupIcon,
      category: "Leads",
    },
    {
      id: 7,
      type: "settings",
      title: "Settings updated",
      description: "Business profile settings were updated",
      timestamp: "2024-03-15T07:30:00",
      icon: CogIcon,
      category: "Settings",
    },
    {
      id: 8,
      type: "event",
      title: "Event created",
      description: 'New webinar "Career Development" scheduled',
      timestamp: "2024-03-15T07:15:00",
      icon: CalendarIcon,
      category: "Events",
    },
    {
      id: 9,
      type: "product",
      title: "Product added",
      description: 'New product "Premium Course Bundle" added to store',
      timestamp: "2024-03-15T07:00:00",
      icon: BuildingStorefrontIcon,
      category: "Products",
    },
    {
      id: 10,
      type: "service",
      title: "Service updated",
      description: "Consulting service pricing updated",
      timestamp: "2024-03-15T06:45:00",
      icon: WrenchScrewdriverIcon,
      category: "Services",
    },
  ],
  categories: [
    "All",
    "User Management",
    "Courses",
    "Payments",
    "System",
    "Messages",
    "Leads",
    "Settings",
    "Events",
    "Products",
    "Services",
  ],
};

export default function ActivityPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [timeRange, setTimeRange] = useState("all");

  const filteredActivities = activityData.activities.filter((activity) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || activity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-container pt-16">
      <div className="p-6">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Activity</h1>
            <p className="text-gray-600 mt-1">
              Monitor system activities and user actions
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search activities..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex-1">
              <div className="relative">
                <FunnelIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {activityData.categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Time Range Filter */}
            <div className="flex-1">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
          </div>
        </div>

        {/* Activity List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="divide-y divide-gray-200">
            {filteredActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-900">
                          {activity.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {activity.description}
                      </p>
                      <div className="mt-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {activity.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
