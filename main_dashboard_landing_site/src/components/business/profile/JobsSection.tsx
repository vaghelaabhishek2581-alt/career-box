'use client'

import React, { useState } from 'react'
import { FaSearch, FaBookmark, FaBriefcase, FaMapMarkerAlt, FaMoneyBillWave, FaClock } from 'react-icons/fa'
import { Job } from '@/types/business'
import MainHeader from '@/components/ui/main-title'

interface JobsSectionProps {
  jobs: Job[]
}

export default function JobsSection({ jobs }: JobsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedExperience, setSelectedExperience] = useState('')
  const [selectedSalaryRange, setSelectedSalaryRange] = useState('')
  const [viewType, setViewType] = useState<'all' | 'saved'>('all')

  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote']
  const departments = Array.from(new Set(jobs.map(job => job.department)))
  const experienceRanges = ['0-2 years', '2-5 years', '5-8 years', '8+ years']
  const salaryRanges = ['0-3 LPA', '3-6 LPA', '6-10 LPA', '10-15 LPA', '15+ LPA']

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = !selectedType || job.type === selectedType
    const matchesDepartment = !selectedDepartment || job.department === selectedDepartment
    const matchesExperience = !selectedExperience || job.experience === selectedExperience
    const matchesSalary = !selectedSalaryRange || job.salary.includes(selectedSalaryRange)

    return matchesSearch && matchesType && matchesDepartment && matchesExperience && matchesSalary
  })

  return (
    <div className="space-y-4 bg-white rounded-2xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <MainHeader klass="cardHeading" title={jobs.length} year="Open Positions"></MainHeader>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('all')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            All Jobs
          </button>
          <button
            onClick={() => setViewType('saved')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'saved'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Saved Jobs
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="space-y-4">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
          autoComplete="nope"
            type="text"
            placeholder="Search jobs by title, department, or keywords"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Job Types</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Experience Level</option>
            {experienceRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>

          <select
            value={selectedSalaryRange}
            onChange={(e) => setSelectedSalaryRange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Salary Range</option>
            {salaryRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filteredJobs.map((job) => (
          <div key={job.id} className="cardStyle">
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{job.title}</h3>
                  <p className="text-blue-600">{job.department}</p>
                </div>
                <button className="p-2 text-gray-400 hover:text-blue-600 rounded-xl hover:bg-gray-50">
                  <FaBookmark className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FaBriefcase className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaClock className="w-4 h-4" />
                  <span>{job.experience}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaMoneyBillWave className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {job.requirements.slice(0, 3).map((req, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm"
                  >
                    {req}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Posted on {new Date(job.postedDate).toLocaleDateString()}
                </span>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    // Handle apply click
                  }}
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 