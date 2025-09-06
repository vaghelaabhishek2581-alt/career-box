"use client";

import React, { useState } from "react";
import {
  CurrencyDollarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ChartBarIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import BusinessLayout from "@/components/layouts/BusinessLayout";

// Sample revenue data - In real app, this would come from an API
const revenueData = {
  summary: {
    totalRevenue: 125000,
    growth: 12.5,
    averageOrderValue: 250,
    totalOrders: 500,
    refundRate: 2.5,
  },
  transactions: [
    {
      id: "TRX-001",
      date: "2024-03-15",
      customer: "John Smith",
      amount: 299.0,
      type: "Course Purchase",
      status: "Completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "TRX-002",
      date: "2024-03-14",
      customer: "Sarah Johnson",
      amount: 499.0,
      type: "Subscription",
      status: "Completed",
      paymentMethod: "Bank Transfer",
    },
    {
      id: "TRX-003",
      date: "2024-03-14",
      customer: "Mike Wilson",
      amount: 199.0,
      type: "Course Purchase",
      status: "Refunded",
      paymentMethod: "Credit Card",
    },
  ],
  revenueBySource: [
    { source: "Course Sales", amount: 75000, percentage: 60 },
    { source: "Subscriptions", amount: 35000, percentage: 28 },
    { source: "Consulting", amount: 15000, percentage: 12 },
  ],
  monthlyRevenue: [
    { month: "Jan", amount: 95000 },
    { month: "Feb", amount: 105000 },
    { month: "Mar", amount: 125000 },
  ],
};

export default function RevenuePage() {
  const [timeRange, setTimeRange] = useState("month");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const timeRanges = [
    { value: "week", label: "Last 7 Days" },
    { value: "month", label: "Last 30 Days" },
    { value: "quarter", label: "Last 90 Days" },
    { value: "year", label: "Last 12 Months" },
  ];

  const statuses = [
    { value: "all", label: "All Transactions" },
    { value: "completed", label: "Completed" },
    { value: "pending", label: "Pending" },
    { value: "refunded", label: "Refunded" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Refunded":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <BusinessLayout>
      <div className="page-container pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Revenue</h1>
              <p className="text-gray-600 mt-1">
                Track your financial performance
              </p>
            </div>
            <div className="flex space-x-4">
              <button className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center gap-2">
                <FunnelIcon className="w-5 h-5" />
                Filter
              </button>
              <button className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center gap-2">
                <ArrowDownTrayIcon className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>

          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CurrencyDollarIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ${revenueData.summary.totalRevenue.toLocaleString()}
                  </p>
                  <div className="flex items-center mt-1">
                    <ArrowUpIcon className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500 ml-1">
                      {revenueData.summary.growth}% vs last period
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <DocumentTextIcon className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Average Order Value</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ${revenueData.summary.averageOrderValue}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <ChartBarIcon className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {revenueData.summary.totalOrders}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-red-100 rounded-lg">
                  <ArrowDownIcon className="w-6 h-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Refund Rate</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {revenueData.summary.refundRate}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-gray-900">
                Revenue Overview
              </h3>
              <div className="flex space-x-4">
                {timeRanges.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => setTimeRange(range.value)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      timeRange === range.value
                        ? "bg-blue-100 text-blue-800"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">
                Revenue chart will be displayed here
              </p>
            </div>
          </div>

          {/* Revenue by Source */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">
              Revenue by Source
            </h3>
            <div className="space-y-4">
              {revenueData.revenueBySource.map((source) => (
                <div key={source.source} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-900">{source.source}</span>
                      <span className="text-gray-500">
                        ${source.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {source.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  Recent Transactions
                </h3>
                <select
                  className="rounded-lg border-gray-300 text-sm"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Transaction ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Method
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {revenueData.transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.customer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${transaction.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            transaction.status
                          )}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.paymentMethod}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}
