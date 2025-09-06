/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  UserIcon,
  CheckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import BusinessLayout from "@/components/layouts/BusinessLayout";

// Sample roles data - In real app, this would come from an API
const roles = [
  {
    id: 1,
    name: "Administrator",
    description: "Full system access with all permissions",
    users: 2,
    permissions: [
      "Manage Users",
      "Manage Roles",
      "Manage Courses",
      "Manage Products",
      "Manage Services",
      "Manage Campaigns",
      "View Analytics",
      "Manage Settings",
    ],
    lastUpdated: "2024-03-15",
  },
  {
    id: 2,
    name: "Course Manager",
    description: "Manage courses and student enrollments",
    users: 5,
    permissions: [
      "Manage Courses",
      "View Analytics",
      "Manage Students",
      "View Reports",
    ],
    lastUpdated: "2024-03-14",
  },
  {
    id: 3,
    name: "Marketing Manager",
    description: "Manage marketing campaigns and content",
    users: 3,
    permissions: [
      "Manage Campaigns",
      "Manage Content",
      "View Analytics",
      "Manage Leads",
    ],
    lastUpdated: "2024-03-13",
  },
];

// Available permissions for the system
const availablePermissions = [
  "Manage Users",
  "Manage Roles",
  "Manage Courses",
  "Manage Products",
  "Manage Services",
  "Manage Campaigns",
  "View Analytics",
  "Manage Settings",
  "Manage Students",
  "View Reports",
  "Manage Content",
  "Manage Leads",
];

export default function UserRolesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  const filteredRoles = roles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const togglePermission = (roleId: number, permission: string) => {
    // In a real app, this would update the backend
    console.log("Toggle permission:", roleId, permission);
  };

  return (
    <BusinessLayout>
      <div className="page-container50 pt-16">
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">User Roles</h1>
              <p className="text-gray-600 mt-1">
                Manage user roles and permissions
              </p>
            </div>
            <Link
              href="/userRoles/new"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2"
            >
              <PlusIcon className="w-5 h-5" />
              Add Role
            </Link>
          </div>

          {/* Search */}
          <div className="card">
            <input
              type="text"
              placeholder="Search roles..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Roles List */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Users
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Permissions
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRoles.map((role) => (
                    <tr key={role.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {role.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {role.description}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            Last updated: {role.lastUpdated}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <UserIcon className="w-5 h-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900">
                            {role.users} users
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {availablePermissions.map((permission) => (
                            <button
                              key={permission}
                              onClick={() =>
                                togglePermission(role.id, permission)
                              }
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                role.permissions.includes(permission)
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {role.permissions.includes(permission) ? (
                                <CheckIcon className="w-3 h-3 mr-1" />
                              ) : (
                                <XMarkIcon className="w-3 h-3 mr-1" />
                              )}
                              {permission}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-3">
                          <Link
                            href={`/userRoles/${role.id}/edit`}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <PencilIcon className="w-5 h-5" />
                          </Link>
                          <button
                            className="text-red-600 hover:text-red-900"
                            onClick={() => {
                              // Handle delete
                              console.log("Delete role:", role.id);
                            }}
                          >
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

          {/* Permissions Legend */}
          <div className="card">
            <h3 className="text-sm font-medium text-gray-900 mb-2">
              Permissions Legend
            </h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-100 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Enabled</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-100 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Disabled</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}
