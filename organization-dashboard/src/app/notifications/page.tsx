"use client";

import React, { useState } from "react";
import {
  BellIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
  TrashIcon,
  EnvelopeIcon,
  CalendarIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

// Sample notifications data - In real app, this would come from an API
const notificationsData = {
  summary: {
    total: 12,
    unread: 5,
    important: 3,
    system: 4,
  },
  notifications: [
    {
      id: 1,
      title: "New Course Enrollment",
      message: 'John Smith has enrolled in "Advanced Web Development" course',
      type: "success",
      category: "academic",
      timestamp: "2024-03-15T10:30:00",
      read: false,
      icon: AcademicCapIcon,
    },
    {
      id: 2,
      title: "Payment Received",
      message:
        "Payment of $299.00 received from Sarah Johnson for Enterprise Plan",
      type: "success",
      category: "financial",
      timestamp: "2024-03-15T09:15:00",
      read: false,
      icon: CurrencyDollarIcon,
    },
    {
      id: 3,
      title: "System Update",
      message: "System maintenance scheduled for tonight at 2 AM UTC",
      type: "info",
      category: "system",
      timestamp: "2024-03-15T08:45:00",
      read: true,
      icon: InformationCircleIcon,
    },
    {
      id: 4,
      title: "New Student Group",
      message: 'A new student group "Web Development Cohort" has been created',
      type: "info",
      category: "academic",
      timestamp: "2024-03-15T08:30:00",
      read: true,
      icon: UserGroupIcon,
    },
    {
      id: 5,
      title: "Upcoming Event",
      message: "Career Fair 2024 is scheduled for next week",
      type: "warning",
      category: "event",
      timestamp: "2024-03-15T08:00:00",
      read: false,
      icon: CalendarIcon,
    },
    {
      id: 6,
      title: "Course Completion",
      message: 'Mike Wilson has completed "JavaScript Fundamentals" course',
      type: "success",
      category: "academic",
      timestamp: "2024-03-15T07:45:00",
      read: true,
      icon: CheckCircleIcon,
    },
    {
      id: 7,
      title: "Subscription Expiring",
      message: "Enterprise subscription for Tech Corp will expire in 7 days",
      type: "warning",
      category: "financial",
      timestamp: "2024-03-15T07:30:00",
      read: false,
      icon: ExclamationCircleIcon,
    },
    {
      id: 8,
      title: "New Message",
      message: "New support ticket from Emily Brown",
      type: "info",
      category: "support",
      timestamp: "2024-03-15T07:15:00",
      read: false,
      icon: EnvelopeIcon,
    },
  ],
  categories: [
    { id: "all", name: "All Notifications" },
    { id: "academic", name: "Academic" },
    { id: "financial", name: "Financial" },
    { id: "system", name: "System" },
    { id: "event", name: "Events" },
    { id: "support", name: "Support" },
  ],
};

export default function NotificationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotifications = notificationsData.notifications.filter(
    (notification) => {
      const matchesCategory =
        selectedCategory === "all" ||
        notification.category === selectedCategory;
      const matchesUnread = !showUnreadOnly || !notification.read;
      const matchesSearch =
        notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.message.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesUnread && matchesSearch;
    }
  );

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case "warning":
        return <ExclamationCircleIcon className="w-5 h-5 text-yellow-500" />;
      case "info":
        return <InformationCircleIcon className="w-5 h-5 text-blue-500" />;
      default:
        return <BellIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="page-container pt-16">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">
              Manage your system notifications
            </p>
          </div>
          <button className="text-gray-600 hover:text-gray-900">
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BellIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Notifications</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {notificationsData.summary.total}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <ExclamationCircleIcon className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Unread</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {notificationsData.summary.unread}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-lg">
                <InformationCircleIcon className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Important</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {notificationsData.summary.important}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <BellIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">System Alerts</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {notificationsData.summary.system}
                </p>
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
                placeholder="Search notifications..."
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
                {notificationsData.categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  checked={showUnreadOnly}
                  onChange={(e) => setShowUnreadOnly(e.target.checked)}
                />
                <span className="text-sm text-gray-600">Show unread only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
          {filteredNotifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <div
                key={notification.id}
                className={`p-4 hover:bg-gray-50 transition-colors ${
                  !notification.read ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <Icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </h3>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <p className="mt-1 text-sm text-gray-600">
                        {notification.message}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-gray-500">
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
