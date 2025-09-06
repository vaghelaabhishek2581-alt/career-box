'use client'

import React from 'react'
import Image from 'next/image'
import { FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa'
import MainHeader from '@/components/ui/main-title'

interface Ranking {
  id: string
  title: string
  type: string
  organization: string
  year: string
  rank: string
  description: string
  verificationUrl: string
  certificateImage: string
  isVerified: boolean
}

interface RankingsSectionProps {
  rankings: Ranking[]
}

export default function RankingsSection({ rankings }: RankingsSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <MainHeader klass="cardHeading" title="Rankings & Recognition"></MainHeader>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {rankings.map((ranking) => (
          <div key={ranking.id} className="overflow-hidden cardStyle">
            <div className="flex items-start gap-4 p-6">
              {/* Certificate Image/Logo */}
              <div className="w-[50px]">
                <img
                  src={ranking.certificateImage || '/images/avatars/no-university.svg'}
                  alt={ranking.title}
                  width={80}
                  height={80}
                  className="object-contain w-full h-full"
                />
              </div>

              {/* Ranking Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {ranking.title}
                  </h3>
                  {ranking.isVerified && (
                    <FaCheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">Type:</span>
                    <span className="text-sm text-gray-900">{ranking.type}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">Organization:</span>
                    <span className="text-sm text-gray-900">{ranking.organization}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Year:</span>
                      <span className="text-sm text-gray-900">{ranking.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Rank:</span>
                      <span className="text-sm font-bold text-blue-600">#{ranking.rank}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mt-2">
                    {ranking.description}
                  </p>

                  <a
                    href={ranking.verificationUrl}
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
  )
} 