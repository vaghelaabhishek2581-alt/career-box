"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Business, TabType } from "@/types/business";
import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBuilding,
  FaClock,
  FaEllipsisH,
} from "react-icons/fa";
import { VerifiedIcon } from "@/components/ui/icons";
import BusinessMenuDrawer from "./BusinessMenuDrawer";

interface BusinessDetailsSectionProps {
  organization: Business;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function BusinessDetailsSection({
  organization,
  activeTab,
  onTabChange,
}: BusinessDetailsSectionProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Cover Image */}
      <div className="relative h-64 w-full">
        <img
          src={organization.coverImage || "/images/cover.png"}
          alt="Business Cover"
          className="object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="relative px-6">
        {/* Logo and Basic Info */}
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          {/* Logo */}
          <div className="relative -mt-20 shrink-0">
            <div className="w-40 h-40 rounded-xl border-[3px] border-white overflow-hidden bg-white shadow-lg">
              <img
                src={organization.logo || "/image-off.svg"}
                alt={organization.name}
                width={160}
                height={160}
                className="object-cover"
              />
            </div>
          </div>

          {/* Business Info */}
          <div className="flex-1 space-y-4 mt-4">
            {/* Name and Verification */}
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-normal text-blue-500">
                {organization.name}
              </h1>
              {organization.verified && (
                <VerifiedIcon className="w-6 h-6 text-blue-500" />
              )}
              <div className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                #{organization.ranking || "25"} / 100 NIRF
              </div>
            </div>

            {/* Tagline */}
            <p className="text-lg text-gray-600">
              {organization.tagline || "Empowering minds, shaping futures"}
            </p>

            {/* Business Details */}
            <div className="flex flex-wrap gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <FaBuilding className="w-4 h-4" />
                <span>{organization.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="w-4 h-4" />
                <span>{organization.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaGraduationCap className="w-4 h-4" />
                <span>{organization.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4" />
                <span>Estd. {organization.establishedYear}</span>
              </div>
            </div>

            {/* Followers */}
            <div className="flex items-center gap-2">
              {/* <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white overflow-hidden"
                  >
                    <img
                      src={`/images/avatars/avatar${i}.png`}
                      alt={`Follower ${i}`}
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div> */}
              {/* <span className="text-sm text-gray-600">
                <span className="font-medium">John Doe</span> and 45 others
                following
              </span> */}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              {/* <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                Follow
              </button>
              <button className="px-6 py-2 bg-white text-blue-600 border border-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
                Custom
              </button> */}
              <button className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                Apply
              </button>
              {/* <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                Brochure
              </button> */}
              {/* <button
                ref={menuButtonRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <FaEllipsisH className="w-5 h-5" />
              </button> */}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex border-b overflow-x-auto">
          {/* <button
            onClick={() => onTabChange('home')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap rounded-t-xl ${
              activeTab === 'home'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Home
          </button> */}
          <button
            onClick={() => onTabChange("about")}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap rounded-t-xl ${
              activeTab === "about"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            About
          </button>
          {/* <button
            onClick={() => onTabChange('faculty')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'faculty'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Faculty
          </button> */}
          <button
            onClick={() => onTabChange("courses")}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === "courses"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Courses ({organization.totalCourses})
          </button>
          {/* <button
            onClick={() => onTabChange('products')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'products'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => onTabChange('services')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'services'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => onTabChange('jobs')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'jobs'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Jobs
          </button>
          <button
            onClick={() => onTabChange('events')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'events'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Events
          </button>
          <button
            onClick={() => onTabChange('reviews')}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Reviews
            <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
              {business.rating}
            </span>
          </button> */}
          <button
            onClick={() => onTabChange("contact")}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === "contact"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Menu Drawer */}
      <BusinessMenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        anchorRef={menuButtonRef}
      />
    </div>
  );
}
