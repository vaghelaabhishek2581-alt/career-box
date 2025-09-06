'use client'

import React, { useState } from 'react'
import { Faculty } from '@/types/business'
import Image from 'next/image'
import { FaGraduationCap, FaBriefcase, FaSearch, FaBookmark, FaChevronDown } from 'react-icons/fa'

interface FacultySectionProps {
  faculties: Faculty[]
}

export default function FacultySection({ faculties }: FacultySectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedDesignation, setSelectedDesignation] = useState('')
  const [viewType, setViewType] = useState<'all' | 'saved'>('all')

  const departments = Array.from(new Set(faculties.map(faculty => faculty.department)))
  const designations = Array.from(new Set(faculties.map(faculty => faculty.designation)))

  const filteredFaculties = faculties.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faculty.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faculty.designation.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment = !selectedDepartment || faculty.department === selectedDepartment
    const matchesDesignation = !selectedDesignation || faculty.designation === selectedDesignation

    return matchesSearch && matchesDepartment && matchesDesignation
  })

  return (
    <div className="space-y-6 bg-white p-6 rounded-2xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{faculties.length} Faculty Members</span>
          <span className="text-gray-500">at</span>
          <div className="relative">
            <button className="flex items-center gap-1 text-gray-900 font-medium hover:text-blue-600 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
              UIM, Karnavati University
              <FaChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('all')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setViewType('saved')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'saved'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Saved
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
            autoComplete="nope"
              type="text"
              placeholder="Search faculty by name, department, or designation"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedDesignation}
              onChange={(e) => setSelectedDesignation(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Designations</option>
              {designations.map(designation => (
                <option key={designation} value={designation}>{designation}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Faculty Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filteredFaculties.map((faculty) => (
          <div key={faculty.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48">
              <img
                src={faculty.image}
                alt={faculty.name}
                className="object-cover"
              />
              <button className="absolute top-4 right-4 p-2 text-white hover:text-blue-600 rounded-xl hover:bg-white border border-transparent hover:border-gray-200 transition-all">
                <FaBookmark className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">{faculty.name}</h3>
                <p className="text-blue-600">{faculty.designation}</p>
                <p className="text-gray-600 text-sm">{faculty.department}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FaGraduationCap className="w-4 h-4" />
                  <span>{faculty.qualification}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaBriefcase className="w-4 h-4" />
                  <span>{faculty.experience} Experience</span>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2">Specializations:</h4>
                <div className="flex flex-wrap gap-2">
                  {faculty.specialization.map((spec, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <button
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
                onClick={() => {
                  // Handle view profile click
                }}
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
