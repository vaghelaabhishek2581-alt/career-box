'use client'

import React from 'react'
import Image from 'next/image'
import { FaCheckCircle, FaExclamationCircle, FaTools } from 'react-icons/fa'
import MainHeader from '@/components/ui/main-title'

interface Amenity {
  name: string
  available: boolean
}

interface Specification {
  name: string
  value: string
}

interface Facility {
  id: string
  name: string
  description: string
  image: string
  capacity: number
  amenities: Amenity[]
  status: 'active' | 'inactive' | 'maintenance'
}

interface Infrastructure {
  id: string
  name: string
  description: string
  image: string
  specifications: Specification[]
  status: 'active' | 'inactive' | 'maintenance'
}

interface FacilitiesSectionProps {
  facilities: Facility[]
  infrastructure: Infrastructure[]
}

export default function FacilitiesSection({ facilities, infrastructure }: FacilitiesSectionProps) {
  const getStatusIcon = (status: 'active' | 'inactive' | 'maintenance') => {
    switch (status) {
      case 'active':
        return <FaCheckCircle className="w-5 h-5 text-green-500" />
      case 'inactive':
        return <FaExclamationCircle className="w-5 h-5 text-red-500" />
      case 'maintenance':
        return <FaTools className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusText = (status: 'active' | 'inactive' | 'maintenance') => {
    switch (status) {
      case 'active':
        return 'Active'
      case 'inactive':
        return 'Inactive'
      case 'maintenance':
        return 'Under Maintenance'
    }
  }

  const getStatusColor = (status: 'active' | 'inactive' | 'maintenance') => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Facilities Section */}
      <div className='space-y-2'>
        <MainHeader klass="cardHeading" title="Our Facilities"></MainHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {facilities.map((facility) => (
            <div key={facility.id} className="overflow-hidden cardStyle">
              {/* Facility Image */}
              <div className="">
                <img
                  src={facility.image || '/images/coverImg.jpg'}
                  alt={facility.name}
                  width="100%"
                  height="100%"
                  className="object-fit"
                />
              </div>

              {/* Facility Details */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{facility.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{facility.description}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(facility.status)}`}>
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(facility.status)}
                      <span>{getStatusText(facility.status)}</span>
                    </div>
                  </div>
                </div>

                {/* Capacity */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Capacity:</span>
                  <span className="text-sm text-gray-600">{facility.capacity} people</span>
                </div>

                {/* Amenities */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Amenities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {facility.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm ${amenity.available
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-600'
                          }`}
                      >
                        {amenity.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infrastructure Section */}
      <div className='space-y-2'>
        <MainHeader klass="cardHeading" title="Our Infrastructure"></MainHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {infrastructure.map((item) => (
            <div key={item.id} className="overflow-hidden cardStyle">
              {/* Infrastructure Image */}
              <div className="">
                <img
                  src={item.image || '/images/coverImg.jpg'}
                  alt={item.name}
                  width="100%"
                  height="100%"
                  className="object-fit"
                />
              </div>

              {/* Infrastructure Details */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(item.status)}
                      <span>{getStatusText(item.status)}</span>
                    </div>
                  </div>
                </div>

                {/* Specifications */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Specifications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.specifications.map((spec, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                        title={spec.value}
                      >
                        {spec.name}
                      </span>
                    ))}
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