'use client';
// import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  HomeIcon,
  UserGroupIcon,
  AcademicCapIcon,
  BuildingOffice2Icon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';
const navigation = [
  // Main
  {
    group: 'Main',
    active: true,
    items: [
      { name: 'Dashboard', href: '/', icon: HomeIcon, active: true },
    ]
  },
  // Inquiries
  {
    group: 'Inquiries',
    active: true,
    items: [
      { name: 'Student Inquiries', href: '/inquiries/student', icon: AcademicCapIcon, active: true },
      { name: 'General Inquiries', href: '/inquiries/general', icon: EnvelopeIcon, active: true },
    ]
  },
  // User Management
  {
    group: 'User Management',
    active: true,
    items: [
      { name: 'Users', href: '/users', icon: UserGroupIcon, active: true },
      { name: 'Businesses', href: '/businesses', icon: BuildingOffice2Icon, active: true },
      { name: 'Institutes', href: '/institutes', icon: AcademicCapIcon, active: true }
    ]
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
}
export default function Sidebar({ isOpen, onClose, isCollapsed }: SidebarProps) {
  const pathname = usePathname();
  // const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
  // const [selectedBusiness, setSelectedBusiness] = useState(businesses[0]);
  // const isSettingsPage = pathname?.startsWith('/settings') || pathname === '/system-logs';
  const isActive = (path: string) => {
    return pathname === path;
  };
  const router = useRouter();
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-gray-900/50 z-40 lg:hidden ${isOpen ? 'Block' : 'hidden'
          }`}
        onClick={onClose}
      />
      {/* Sidebar */}
      <div
        className={`fixed left-0 z-50 bg-white shadow-lg transform h-full transition-all duration-300 ease-in-out group ${isCollapsed ? 'w-20' : 'w-64'
          } ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:top-16`}
      >
        <div className="flex flex-col h-full">
          {/* Logo - Mobile Only */}
          <div className="flex items-center justify-center h-16 bg-white border-b border-gray-100 lg:hidden">
            <Link href="/" className="text-xl font-bold text-blue-600" >
              {!isCollapsed && 'CareerBox Business'}
            </Link>
          </div>
          {/* Navigation */}
          <div className="flex-1 flex flex-col min-h-0">
            <nav
              className="flex-1 px-4 py-4 space-y-6 overflow-y-auto pb-20 scrollbar-none group-hover:scrollbar-thin group-hover:scrollbar-track-gray-100 group-hover:scrollbar-thumb-gray-300"
            >
              {navigation.map((group) => (
                <div key={group.group}>
                  {(!isCollapsed && group.active) && (
                    <h3 className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {group.group}
                    </h3>
                  )}
                  <div className="mt-2 space-y-1">
                    {group.items.map((item) => {
                      const active = isActive(item.href);
                      return (item.active && (
                        <Link
                          // Added unique key
                          key={`${group.group}-${item.name}`}
                          href={item.href}
                          className={`flex items-center px-2 py-2 rounded-lg group transition-colors duration-200 ${active
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          title={isCollapsed ? item.name : undefined}
                          >
                          <item.icon
                            className={`w-5 h-5 ${isCollapsed ? 'mx-auto' : 'mr-3'
                              } ${active ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'
                              }`}
                          />
                          {!isCollapsed && item.name}
                        </Link>));
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
