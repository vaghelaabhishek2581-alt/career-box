'use client'

import MainHeader from '@/components/ui/main-title'
import React, { useState } from 'react'
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa'

interface ListingSectionProps {
  title: string
  items: any[]
  renderItem: (item: any) => React.ReactNode
  filters?: {
    label: string
    options: string[]
  }[]
  searchPlaceholder?: string
}

export default function ListingSection({
  title,
  items,
  renderItem,
  filters = [],
  searchPlaceholder = 'Search...'
}: ListingSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({})
  const [showFilters, setShowFilters] = useState(false)

  const filteredItems = items.filter(item => {
    // Apply search filter
    const matchesSearch = Object.values(item).some(value =>
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    )

    // Apply category filters
    const matchesFilters = Object.entries(activeFilters).every(([key, value]) =>
      item[key] === value
    )

    return matchesSearch && matchesFilters
  })

  const handleFilterChange = (filterKey: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterKey]: value
    }))
  }

  const clearFilters = () => {
    setActiveFilters({})
    setSearchQuery('')
  }

  return (
    <div className="cardStyle overflow-hidden p-[30px]">
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title={title}></MainHeader>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
            autoComplete="nope"
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50"
          >
            <FaFilter className="text-gray-400" />
            <span>Filters</span>
            {Object.keys(activeFilters).length > 0 && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-xl text-sm">
                {Object.keys(activeFilters).length}
              </span>
            )}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-gray-900">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {filters.map(filter => (
                <div key={filter.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {filter.label}
                  </label>
                  <select
                    value={activeFilters[filter.label.toLowerCase()] || ''}
                    onChange={(e) => handleFilterChange(filter.label.toLowerCase(), e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All</option>
                    {filter.options.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-600">
            {filteredItems.length} {title.toLowerCase()} found
          </p>
          {Object.keys(activeFilters).length > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <FaTimes />
              Clear filters
            </button>
          )}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredItems.map((item, index) => (
            <div key={item.id || index} className="cardStyle px-[10px] py-[20px] overflow-hidden">
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 