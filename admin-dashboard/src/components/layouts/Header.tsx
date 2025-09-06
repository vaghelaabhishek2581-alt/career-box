'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Bars3Icon,
  BellIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  QuestionMarkCircleIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import { useClickOutside } from '@/hooks/useClickOutside';

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarCollapsed: boolean;
}

export default function Header({ onMenuClick, isSidebarCollapsed }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [unreadMessages] = useState(3);

  // Ref for profile dropdown container
  const profileRef = useRef<HTMLDivElement>(null);

  // Click outside handler for profile dropdown
  useClickOutside(profileRef as React.RefObject<HTMLElement>, () => setIsProfileOpen(false));

  return (
    <header className="fixed top-0 left-0 right-0 z-[51] bg-white shadow-sm">
      <div className="px-2 sm:px-2 lg:px-2">
        {/* Mobile Search Bar - Shown when search is active */}
        {isSearchOpen && (
          <div className="absolute inset-x-0 top-0 z-[52] bg-white p-4 md:hidden">
            <div className="relative flex items-center">
              <MagnifyingGlassIcon className="absolute left-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search leads, courses..."
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                className="absolute right-3 p-1"
                onClick={() => setIsSearchOpen(false)}
              >
                <XMarkIcon className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center flex-1">
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {!isSidebarCollapsed ? (
                <Bars3Icon className="w-6 h-6 text-gray-600" />
              ) : (
                <XMarkIcon className="w-6 h-6 text-gray-600" />
              )}
            </button>

            {/* Logo - Always visible */}
            <div className="ml-2 flex-shrink-0">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                CareerBox Admin
              </Link>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden md:block ml-8 flex-1 max-w-2xl">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search users, businesses, content..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Mobile Search Button */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-gray-500"
              onClick={() => setIsSearchOpen(true)}
            >
              <MagnifyingGlassIcon className="w-6 h-6" />
            </button>

            {/* System Status */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-green-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-green-700">System Online</span>
            </div>

            {/* Messages */}
            <Link
              href="/messages"
              className="p-2 text-gray-400 hover:text-gray-500 relative">
              <span className="sr-only">View messages</span>
              <ChatBubbleLeftRightIcon className="w-6 h-6" />
              {unreadMessages > 0 && (
                <span className="absolute top-0 right-0 h-5 w-5 rounded-full bg-blue-600 text-white text-xs font-medium flex items-center justify-center transform -translate-y-1 translate-x-1">
                  {unreadMessages}
                </span>
              )}
            </Link>

            {/* Help */}
            <Link
              href="/help"
              className="p-2 text-gray-400 hover:text-gray-500">
              <span className="sr-only">Help Center</span>
              <QuestionMarkCircleIcon className="w-6 h-6" />
            </Link>

            {/* Calendar */}
            <Link
              href="/calendar"
              className="p-2 text-gray-400 hover:text-gray-500">
              <span className="sr-only">Calendar</span>
              <CalendarIcon className="w-6 h-6" />
            </Link>

            {/* Notifications */}
            <Link
              href="/notifications"
              className="p-2 text-gray-400 hover:text-gray-500 relative"
              >
              <span className="sr-only">View notifications</span>
              <div className="relative">
                <BellIcon className="w-6 h-6" />
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
              </div>
            </Link>

            {/* Profile dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                className="flex items-center space-x-3"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <img
                  src="/globe.svg"
                  alt="Admin Avatar"
                  className="w-10 h-10 rounded-full"
                />
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  Admin User
                </span>
              </button>

              {/* Dropdown menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 py-2 bg-white rounded-lg shadow-lg border-2 border-gray-200 z-[60]">
                  <Link
                    href="/profile"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                    <UserCircleIcon className="w-5 h-5 mr-3 text-gray-400" />
                    My Profile
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                    <Cog6ToothIcon className="w-5 h-5 mr-3 text-gray-400" />
                    Settings
                  </Link>
                  <hr className="my-1 border-gray-200" />
                  <Link
                    href="/login"
                    className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                    <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3 text-red-400" />
                    Sign out
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

