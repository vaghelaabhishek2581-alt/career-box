'use client'

import React from 'react'
import Image from 'next/image'
import { FaExternalLinkAlt, FaCheckCircle, FaClock } from 'react-icons/fa'
import MainHeader from '@/components/ui/main-title'

interface Award {
  id: string
  title: string
  category: string
  year: string
  issuer: string
  description: string
  verificationUrl: string
  certificateImage: string
  isVerified: boolean
}

interface Membership {
  id: string
  organization: string
  type: string
  membershipNumber: string
  startDate: string
  endDate: string
  description: string
  verificationUrl: string
  certificateImage: string
  isVerified: boolean
}

interface AwardsSectionProps {
  awards: Award[]
  memberships: Membership[]
}

export default function AwardsSection({ awards, memberships }: AwardsSectionProps) {
  return (
    <div className="space-y-12">
      {/* Awards Section */}
      <div className="space-y-6">
        <MainHeader klass="cardHeading" title="Awards & Recognition"></MainHeader>
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          {awards.map((award) => (
            <div key={award.id} className="overflow-hidden cardStyle">
              <div className="flex items-start gap-4 p-6">
                {/* Certificate Image/Logo */}
                <div className="w-[50px]">
                  <img
                    src={award.certificateImage || '/images/avatars/no-university.svg'}
                    alt={award.title}
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* Award Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {award.title}
                    </h3>
                    {award.isVerified && (
                      <FaCheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Category:</span>
                      <span className="text-sm text-gray-900">{award.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Issuer:</span>
                      <span className="text-sm text-gray-900">{award.issuer}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Year:</span>
                      <span className="text-sm text-gray-900">{award.year}</span>
                    </div>

                    <p className="text-sm text-gray-600 mt-2">
                      {award.description}
                    </p>

                    <a
                      href={award.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2"
                    >
                      Verify
                      <FaExternalLinkAlt className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Memberships Section */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Professional Memberships"></MainHeader>
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          {memberships.map((membership) => (
            <div key={membership.id} className="overflow-hidden cardStyle">
              <div className="flex items-start gap-4 p-6">
                {/* Certificate Image/Logo */}
                <div className="w-[50px]">
                  <img
                    src={membership.certificateImage || '/images/avatars/no-university.svg'}
                    alt={membership.organization}
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* Membership Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {membership.organization}
                    </h3>
                    {membership.isVerified && (
                      <FaCheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Type:</span>
                      <span className="text-sm text-gray-900">{membership.type}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Membership No:</span>
                      <span className="text-sm text-gray-900">{membership.membershipNumber}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <FaClock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {membership.startDate} - {membership.endDate}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mt-2">
                      {membership.description}
                    </p>

                    <a
                      href={membership.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2"
                    >
                      Verify
                      <FaExternalLinkAlt className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 