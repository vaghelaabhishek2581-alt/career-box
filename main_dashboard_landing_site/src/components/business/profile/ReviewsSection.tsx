'use client'

import React from 'react'
import { FaStar } from 'react-icons/fa'
import Image from 'next/image'
import MainHeader from '@/components/ui/main-title'

interface ReviewMetric {
  label: string
  rating: number
}

interface Review {
  id: string
  authorName: string
  authorImage: string
  program: string
  batch: string
  rating: number
  date: string
  title: string
  content: {
    faculty?: string
    infrastructure?: string
    campusLife?: string
  }
  metrics: {
    faculty: number
    infrastructure: number
    campusLife: number
    valueForMoney: number
    placements: number
  }
}

interface ReviewsSectionProps {
  overallRating: number
  totalReviews: number
  verifiedReviews: number
  ratingCounts: { [key: number]: number }
  metrics: ReviewMetric[]
  reviews: Review[]
  lastUpdated: string
}

export default function ReviewsSection({
  overallRating,
  totalReviews,
  verifiedReviews,
  ratingCounts,
  reviews,

}: ReviewsSectionProps) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  const calculatePercentage = (count: number) => {
    return (count / totalReviews) * 100
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <MainHeader klass="cardHeading" title="Ratings & Reviews" ></MainHeader>
        {/* <span className="text-sm text-gray-500">Last Updated on {lastUpdated}</span> */}
      </div>

      {/* Description */}
      <div className="text-gray-600">
        <p className="mb-4">
          Karnavati University is a private institution which was established in 2017.
          Karnavati University comprises six constituent colleges that include the
          Unitedworld Institute of Design, Unitedworld School of Business, Unitedworld
          School of Liberal Arts & Mass Communication, Unitedworld School of Law,
          Unitedworld School of Computational Intelligence, and Karnavati School of Dentistry.
        </p>
        <p>
          Karnavati University offers a variety of undergraduate, postgraduate, and doctoral
          programmes in several disciplines. Some of
        </p>
      </div>

      {/* Rating Summary Box */}
      <div className="bg-blue-50 rounded-2xl p-8">
        <div className="flex flex-col items-center">
          {/* Overall Rating */}
          <div className="flex items-start gap-12 mb-8">
            <div className="text-center">
              <div className="flex items-baseline">
                <FaStar className="w-8 h-8 text-yellow-400 mr-2" />
                <span className="text-5xl font-bold text-gray-900">{overallRating}</span>
                <span className="text-lg text-gray-600">/5</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-gray-600">
                <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-green-600">{verifiedReviews}</span>
                <span>Verified Reviews</span>
              </div>
            </div>
            <div className="flex-1 space-y-2 min-w-[300px]">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2">
                  <div className="flex items-center w-6">
                    <FaStar className="w-4 h-4 text-blue-600" />
                    <span className="text-blue-600 ml-1">{rating}</span>
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${calculatePercentage(ratingCounts[rating])}%` }}
                    />
                  </div>
                  <span className="w-12 text-sm text-gray-600 text-right">{ratingCounts[rating]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-5 gap-4 w-full">
            <div className="p-4 bg-white rounded-xl text-center space-y-2">
              <svg className="w-6 h-6 mx-auto text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div className="text-sm font-medium text-gray-900">Faculty & Course</div>
              <div className="flex items-center justify-center">
                <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-xl font-semibold">4.5</span>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl text-center space-y-2">
              <svg className="w-6 h-6 mx-auto text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <div className="text-sm font-medium text-gray-900">Infrastructure</div>
              <div className="flex items-center justify-center">
                <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-xl font-semibold">4.6</span>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl text-center space-y-2">
              <svg className="w-6 h-6 mx-auto text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <div className="text-sm font-medium text-gray-900">Campus Life</div>
              <div className="flex items-center justify-center">
                <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-xl font-semibold">4.7</span>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl text-center space-y-2">
              <svg className="w-6 h-6 mx-auto text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm font-medium text-gray-900">Value for Money</div>
              <div className="flex items-center justify-center">
                <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-xl font-semibold">4.7</span>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl text-center space-y-2">
              <svg className="w-6 h-6 mx-auto text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div className="text-sm font-medium text-gray-900">Placements</div>
              <div className="flex items-center justify-center">
                <FaStar className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-xl font-semibold">4.6</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="space-y-4"
          >
            {/* Review Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12">
                  <img
                    src={review.authorImage || '/images/avatars/no-avatar.svg'}
                    alt={review.authorName}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{review.authorName}</h3>
                  <p className="text-sm text-gray-600">
                    {review.program} - Batch of {review.batch}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  {renderStars(review.rating)}
                  <span className="font-medium text-gray-900">{review.rating}</span>
                </div>
                <span className="text-sm text-gray-500">Reviewed on {review.date}</span>
              </div>
            </div>

            {/* Review Title */}
            <h4 className="text-lg font-medium text-gray-900">{review.title}</h4>

            {/* Review Content */}
            <div className="space-y-2">
              {review.content.faculty && (
                <div>
                  <span className="font-medium">Faculty:</span> {review.content.faculty}
                </div>
              )}
              {review.content.infrastructure && (
                <div>
                  <span className="font-medium">Infrastructure:</span>{' '}
                  {review.content.infrastructure}
                </div>
              )}
              {review.content.campusLife && (
                <div>
                  <span className="font-medium">Campus Life:</span>{' '}
                  {review.content.campusLife}
                </div>
              )}
            </div>

            {/* Individual Ratings */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Faculty</span>
                <div className="flex items-center">
                  <FaStar className={`w-4 h-4 ${review.metrics.faculty >= 1 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  <span className="ml-1 text-sm">{review.metrics.faculty}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Infrastructure</span>
                <div className="flex items-center">
                  <FaStar className={`w-4 h-4 ${review.metrics.infrastructure >= 1 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  <span className="ml-1 text-sm">{review.metrics.infrastructure}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Campus Life</span>
                <div className="flex items-center">
                  <FaStar className={`w-4 h-4 ${review.metrics.campusLife >= 1 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  <span className="ml-1 text-sm">{review.metrics.campusLife}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Value for Money</span>
                <div className="flex items-center">
                  <FaStar className={`w-4 h-4 ${review.metrics.valueForMoney >= 1 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  <span className="ml-1 text-sm">{review.metrics.valueForMoney}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Placements</span>
                <div className="flex items-center">
                  <FaStar className={`w-4 h-4 ${review.metrics.placements >= 1 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  <span className="ml-1 text-sm">{review.metrics.placements}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
