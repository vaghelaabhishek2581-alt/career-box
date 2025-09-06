/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState } from "react";
import {
  CheckCircleIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";
import BusinessLayout from "@/components/layouts/BusinessLayout";

// Sample subscription data - In real app, this would come from an API
const subscriptionData = {
  plans: [
    {
      id: 1,
      name: "Basic",
      price: 29,
      interval: "month",
      description: "Essential features for small businesses",
      features: [
        "Up to 5 users",
        "Basic analytics",
        "Email support",
        "1GB storage",
      ],
      subscribers: 150,
      revenue: 4350,
      status: "active",
    },
    {
      id: 2,
      name: "Professional",
      price: 99,
      interval: "month",
      description: "Advanced features for growing businesses",
      features: [
        "Up to 20 users",
        "Advanced analytics",
        "Priority support",
        "10GB storage",
        "API access",
      ],
      subscribers: 75,
      revenue: 7425,
      status: "active",
    },
    {
      id: 3,
      name: "Enterprise",
      price: 299,
      interval: "month",
      description: "Full features for large organizations",
      features: [
        "Unlimited users",
        "Custom analytics",
        "24/7 support",
        "Unlimited storage",
        "API access",
        "Custom integrations",
      ],
      subscribers: 25,
      revenue: 7475,
      status: "active",
    },
  ],
  subscribers: [
    {
      id: "SUB-001",
      customer: "John Smith",
      plan: "Professional",
      status: "active",
      startDate: "2024-01-15",
      nextBilling: "2024-04-15",
      amount: 99.0,
      paymentMethod: "Visa ending in 4242",
    },
    {
      id: "SUB-002",
      customer: "Sarah Johnson",
      plan: "Basic",
      status: "active",
      startDate: "2024-02-01",
      nextBilling: "2024-05-01",
      amount: 29.0,
      paymentMethod: "Mastercard ending in 8888",
    },
    {
      id: "SUB-003",
      customer: "Mike Wilson",
      plan: "Enterprise",
      status: "cancelled",
      startDate: "2024-01-01",
      nextBilling: "2024-04-01",
      amount: 299.0,
      paymentMethod: "Bank Transfer",
    },
  ],
};

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("all");

  const statuses = [
    { value: "all", label: "All Subscribers" },
    { value: "active", label: "Active" },
    { value: "cancelled", label: "Cancelled" },
    { value: "pending", label: "Pending" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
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
              <h1 className="text-2xl font-bold text-gray-900">
                Subscriptions
              </h1>
              <p className="text-gray-600 mt-1">
                Manage subscription plans and billing
              </p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <PlusIcon className="w-5 h-5" />
              Add Plan
            </button>
          </div>

          {/* Subscription Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionData.plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-lg shadow-sm p-6 border-2 ${
                  selectedPlan === plan.id
                    ? "border-blue-500"
                    : "border-transparent hover:border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {plan.description}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <PencilIcon className="w-5 h-5" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-baseline">
                    <span className="text-3xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-500 ml-1">/{plan.interval}</span>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <UserGroupIcon className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {plan.subscribers} subscribers
                      </span>
                    </div>
                    <div className="flex items-center">
                      <CurrencyDollarIcon className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        ${plan.revenue}/month
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Subscribers List */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  Subscribers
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
                      Subscription ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Start Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Next Billing
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Method
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {subscriptionData.subscribers.map((subscriber) => (
                    <tr key={subscriber.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {subscriber.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {subscriber.customer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {subscriber.plan}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            subscriber.status
                          )}`}
                        >
                          {subscriber.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {subscriber.startDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {subscriber.nextBilling}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${subscriber.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {subscriber.paymentMethod}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-3">
                          <button className="text-blue-600 hover:text-blue-900">
                            <PencilIcon className="w-5 h-5" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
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
