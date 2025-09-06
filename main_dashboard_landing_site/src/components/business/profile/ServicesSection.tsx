'use client'

import React, { useState } from 'react'
import { FaSearch, FaHeart, FaRegHeart, FaChevronDown, FaWhatsapp, FaClock, FaMapMarkerAlt } from 'react-icons/fa'
import Image from 'next/image'

export default function ServicesSection({ services }: {
  services: Array<{
    id: string;
    name: string;
    description: string;
    category: string;
    type: string;
    image: string;
    duration: string;
    location?: string;
    price: {
      amount: number;
      duration: string;
    };
    features: string[];
  }>
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [viewType, setViewType] = useState<'all' | 'saved'>('all')
  const [savedServices, setSavedServices] = useState<string[]>([])

  const categories = Array.from(new Set(services.map(service => service.category)))
  const types = ['Online', 'Offline', 'Hybrid']

  const toggleSaved = (serviceId: string) => {
    setSavedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    )
  }

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || service.category === selectedCategory
    const matchesType = !selectedType || service.type === selectedType
    const matchesSaved = viewType === 'all' || (viewType === 'saved' && savedServices.includes(service.id))

    return matchesSearch && matchesCategory && matchesType && matchesSaved
  })

  return (
    <div className="space-y-6 bg-white rounded-2xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{services.length} Services</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('all')}
            className={`px-6 py-2 rounded-xl transition-all border ${viewType === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
              }`}
          >
            All
          </button>
          <button
            onClick={() => setViewType('saved')}
            className={`px-6 py-2 rounded-xl transition-all border ${viewType === 'saved'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
              }`}
          >
            Saved
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
            autoComplete="nope"
              type="text"
              placeholder="Search services by name or description"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="cardStyle">
            {/* Service Image */}
            <div className="relative overflow-hidden">
              <img
                src={service.image || '/images/coverImg.jpg'}
                alt={service.name}
                className="object-cover"
              />
              <button
                onClick={() => toggleSaved(service.id)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:bg-gray-50"
              >
                {savedServices.includes(service.id) ? (
                  <FaHeart className="w-5 h-5 text-red-500" />
                ) : (
                  <FaRegHeart className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-white text-gray-700 rounded-xl text-sm shadow-md">
                  {service.type}
                </span>
              </div>
            </div>

            {/* Service Details */}
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <FaClock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
                {service.location && (
                  <div className="flex items-center gap-1">
                    <FaMapMarkerAlt className="w-4 h-4" />
                    <span>{service.location}</span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  $ {service.price.amount}
                </span>
                <span className="text-sm text-gray-500">
                  / {service.price.duration}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-50 text-gray-600 rounded-xl text-sm border border-gray-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
                  Book Now
                </button>
                <button className="px-4 py-2 text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-200">
                  <FaWhatsapp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 