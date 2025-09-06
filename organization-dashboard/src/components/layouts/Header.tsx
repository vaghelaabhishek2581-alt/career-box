/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Bars3Icon,
  BellIcon,
  MagnifyingGlassIcon,
  Cog6ToothIcon,
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  BuildingOffice2Icon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth/session";
import toast from "react-hot-toast";
import { selectOrganization } from "@/store/slices/organizationSlice";
import { useAppSelector } from "@/store/store";
import Image from "next/image";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { profile } = useAppSelector(selectOrganization);
  console.log(profile?.profileImage);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [unreadMessages] = useState(3);

  const router = useRouter();
  const handleLogout = async () => {
    try {
      signOut();

      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error: any) {
      toast.error("Logout failed");
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[51] bg-white shadow-sm">
      <div className="px-4">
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
              type="button"
              className="p-2 text-gray-500 lg:hidden"
              onClick={onMenuClick}
            >
              <Bars3Icon className="w-6 h-6" />
            </button>

            {/* Logo - Always visible */}
            <div className="ml-2 flex-shrink-0">
              <Link
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
              >
                CareerBox Business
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
                  placeholder="Search leads, courses..."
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

            {/* Messages */}
            <Link
              href="/messages"
              className="p-2 text-gray-400 hover:text-gray-500 relative"
            >
              <span className="sr-only">View messages</span>
              <ChatBubbleLeftRightIcon className="w-6 h-6" />
              {unreadMessages > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-blue-600 text-white text-xs font-medium flex items-center justify-center transform -translate-y-1 translate-x-1">
                  {unreadMessages}
                </span>
              )}
            </Link>

            {/* Notifications */}
            <Link
              href="/notifications"
              className="p-2 text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">View notifications</span>
              <div className="relative">
                <BellIcon className="w-6 h-6" />
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
              </div>
            </Link>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center space-x-3"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                {profile && profile.profileImage ? (
                  <Image
                    src={profile.profileImage}
                    alt="Business Avatar"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <BuildingOffice2Icon className="w-6 h-6 text-blue-600" />
                )}
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {profile && profile.name}
                </span>
              </button>

              {/* Dropdown menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 py-2 bg-white rounded-lg shadow-lg border-2 border-gray-200">
                  <Link
                    href="/editBusiness"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <BuildingOffice2Icon className="w-5 h-5 mr-3 text-gray-400" />
                    Edit Business
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Cog6ToothIcon className="w-5 h-5 mr-3 text-gray-400" />
                    Settings
                  </Link>
                  <Link
                    href="/help"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <QuestionMarkCircleIcon className="w-5 h-5 mr-3 text-gray-400" />
                    Help & Support
                  </Link>
                  <hr className="my-1 border-gray-200" />
                  {/* <Link
                    href="/logout"
                    className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3 text-red-400" />
                    Sign out
                  </Link> */}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="flex-grow text-left text-sm">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
