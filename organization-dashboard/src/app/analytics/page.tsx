/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  UserGroupIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@heroicons/react/24/outline";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Sample data for charts
const revenueData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue",
      data: [320000, 420000, 380000, 450000, 420000, 480000],
      borderColor: "rgb(59, 130, 246)",
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      fill: true,
    },
  ],
};

const enrollmentData = {
  labels: [
    "Web Dev",
    "Data Science",
    "Digital Marketing",
    "UI/UX",
    "Cloud Computing",
  ],
  datasets: [
    {
      label: "Enrollments",
      data: [65, 45, 38, 24, 18],
      backgroundColor: [
        "rgba(59, 130, 246, 0.8)",
        "rgba(16, 185, 129, 0.8)",
        "rgba(245, 158, 11, 0.8)",
        "rgba(99, 102, 241, 0.8)",
        "rgba(236, 72, 153, 0.8)",
      ],
    },
  ],
};

const leadSourceData = {
  labels: ["Website", "Referral", "Social Media", "Email Campaign", "Events"],
  datasets: [
    {
      data: [35, 25, 20, 15, 5],
      backgroundColor: [
        "rgba(59, 130, 246, 0.8)",
        "rgba(16, 185, 129, 0.8)",
        "rgba(245, 158, 11, 0.8)",
        "rgba(99, 102, 241, 0.8)",
        "rgba(236, 72, 153, 0.8)",
      ],
    },
  ],
};

const stats = [
  {
    name: "Total Revenue",
    value: "₹24.7L",
    change: "+12.5%",
    trend: "up",
    icon: CurrencyDollarIcon,
  },
  {
    name: "Active Students",
    value: "1,847",
    change: "+8.3%",
    trend: "up",
    icon: UserGroupIcon,
  },
  {
    name: "Course Completion",
    value: "92%",
    change: "-2.4%",
    trend: "down",
    icon: AcademicCapIcon,
  },
  {
    name: "Lead Conversion",
    value: "28%",
    change: "+5.7%",
    trend: "up",
    icon: ChartBarIcon,
  },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6M");

  return (
    <div className="page-container pt-16">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
            <p className="text-gray-600 mt-1">
              Track your business performance and growth
            </p>
          </div>
          <div className="flex gap-2">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="1M">Last Month</option>
              <option value="3M">Last 3 Months</option>
              <option value="6M">Last 6 Months</option>
              <option value="1Y">Last Year</option>
            </select>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">{stat.name}</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </p>
                    <span
                      className={`ml-2 flex items-center text-sm ${
                        stat.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <ArrowUpIcon className="w-4 h-4" />
                      ) : (
                        <ArrowDownIcon className="w-4 h-4" />
                      )}
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Revenue Overview
            </h3>
            <div className="h-80">
              <Line
                data={revenueData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        callback: function (this: any, value: string | number) {
                          return `₹${Number(value) / 1000}k`;
                        },
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Course Enrollments */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Course Enrollments
            </h3>
            <div className="h-80">
              <Bar
                data={enrollmentData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Lead Sources */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Lead Sources
            </h3>
            <div className="h-80">
              <Doughnut
                data={leadSourceData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "right",
                    },
                  },
                }}
              />
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Key Metrics
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Course Rating</span>
                <span className="font-semibold text-gray-900">4.8/5.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Student Retention Rate</span>
                <span className="font-semibold text-gray-900">94%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Response Time</span>
                <span className="font-semibold text-gray-900">2.5 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Marketing ROI</span>
                <span className="font-semibold text-gray-900">285%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
