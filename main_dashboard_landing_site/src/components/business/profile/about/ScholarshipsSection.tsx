'use client'

import React from 'react'
import { FaGraduationCap, FaFileAlt, FaCheckCircle, FaExternalLinkAlt, FaCalendarAlt, FaUsers } from 'react-icons/fa'
import Image from 'next/image'
import MainHeader from '@/components/ui/main-title'

interface Scholarship {
  id: string
  title: string
  type: string
  provider: string
  year: string
  amount: string
  numberOfAwards: number
  startDate: string
  endDate: string
  applicationUrl: string
  verificationUrl: string
  description: string
  eligibilityCriteria: string[]
  requiredDocuments: string[]
  certificateImage: string
  isVerified: boolean
}

interface ScholarshipsSectionProps {
  scholarships: Scholarship[]
}

export default function ScholarshipsSection({ scholarships }: ScholarshipsSectionProps) {
  return (
    <div className="space-y-4">
      <MainHeader klass="cardHeading" title="Scholarships"></MainHeader>
      <div className="grid grid-cols-1 gap-6">
        {scholarships.map((scholarship) => (
          <div key={scholarship.id} className="overflow-hidden cardStyle">
            <div className="flex items-start gap-4 p-6">
              <div className="w-[50px]">
                <img
                  src={scholarship.certificateImage || '/images/avatars/no-university.svg'}
                  alt={scholarship.title}
                  width={64}
                  height={64}
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{scholarship.title}</h3>
                      {scholarship.isVerified && (
                        <span className="text-green-600">
                          <FaCheckCircle className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <FaGraduationCap className="w-4 h-4" />
                        {scholarship.type}
                      </span>
                      <span>{scholarship.provider}</span>
                      <span>{scholarship.year}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-semibold text-blue-600">{scholarship.amount}</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                      <FaUsers className="w-4 h-4" />
                      <span>{scholarship.numberOfAwards} awards</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt className="w-4 h-4" />
                    {scholarship.startDate} - {scholarship.endDate}
                  </span>
                  <a
                    href={scholarship.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
                  >
                    Verify Scholarship
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-sm text-gray-600 mt-4">{scholarship.description}</p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Eligibility Criteria */}
                  <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
                      <FaCheckCircle className="w-4 h-4 text-green-600" />
                      <span>Eligibility Criteria</span>
                    </div>
                    <ul className="space-y-1">
                      {scholarship.eligibilityCriteria.map((criteria, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-green-600">•</span>
                          {criteria}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Required Documents */}
                  <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
                      <FaFileAlt className="w-4 h-4 text-blue-600" />
                      <span>Required Documents</span>
                    </div>
                    <ul className="space-y-1">
                      {scholarship.requiredDocuments.map((doc, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-blue-600">•</span>
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href={scholarship.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 