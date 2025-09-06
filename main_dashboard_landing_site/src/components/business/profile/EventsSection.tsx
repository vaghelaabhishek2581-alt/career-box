'use client'

import React, { useState } from 'react'
import { FaSearch, FaBookmark, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers, FaLink, FaRegBookmark } from 'react-icons/fa'
import { Event } from '@/types/business'
import Image from 'next/image'

interface EventsSectionProps {
  events: Event[]
}

export default function EventsSection({ events }: EventsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedMode, setSelectedMode] = useState('')
  const [viewType, setViewType] = useState<'all' | 'saved'>('all')
  const [savedEvents, setSavedEvents] = useState<Set<string>>(new Set())

  const eventTypes = ['Conference', 'Workshop', 'Seminar', 'Webinar', 'Hackathon', 'Career Fair', 'Cultural Event']
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const modes = ['In-Person', 'Virtual', 'Hybrid']

  const toggleSaveEvent = (eventId: string) => {
    setSavedEvents(prev => {
      const newSet = new Set(prev)
      if (newSet.has(eventId)) {
        newSet.delete(eventId)
      } else {
        newSet.add(eventId)
      }
      return newSet
    })
  }

  const filteredEvents = events.filter(event => {
    if (viewType === 'saved' && !savedEvents.has(event.id)) {
      return false
    }

    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = !selectedType || event.type === selectedType
    const matchesMonth = !selectedMonth || new Date(event.date).toLocaleString('default', { month: 'long' }) === selectedMonth
    const matchesMode = !selectedMode || event.mode === selectedMode

    return matchesSearch && matchesType && matchesMonth && matchesMode
  })

  return (
    <div className="space-y-6 bg-white rounded-2xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-gray-900">
          {events.length} Upcoming Events
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('all')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setViewType('saved')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'saved'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Saved Events ({savedEvents.size})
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
            placeholder="Search events by name, description, or venue"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Event Types</option>
            {eventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Months</option>
            {months.map(month => (
              <option key={month} value={month}>{month}</option>
            ))}
          </select>

          <select
            value={selectedMode}
            onChange={(e) => setSelectedMode(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Modes</option>
            {modes.map(mode => (
              <option key={mode} value={mode}>{mode}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filteredEvents.map((event) => (
          <div key={event.id} className="cardStyle">
            <div className="relative h-48">
              <img
                src={event.image || '/images/coverImg.jpg'}
                alt={event.name}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <button 
                onClick={() => toggleSaveEvent(event.id)}
                className={`absolute top-3 right-3 p-2.5 rounded-full transition-all transform scale-90 group-hover:scale-100 ${
                  savedEvents.has(event.id)
                    ? 'bg-white text-blue-600 shadow-lg hover:bg-gray-100'
                    : 'bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-blue-600'
                }`}
              >
                {savedEvents.has(event.id) ? (
                  <FaBookmark className="w-5 h-5" />
                ) : (
                  <FaRegBookmark className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    event.mode === 'Virtual' 
                      ? 'bg-purple-50 text-purple-600'
                      : event.mode === 'Hybrid'
                      ? 'bg-teal-50 text-teal-600'
                      : 'bg-blue-50 text-blue-600'
                  }`}>
                    {event.mode}
                  </span>
                  <span className="text-sm text-gray-500">
                    {event.type}
                  </span>
                </div>
                <h3 className="font-semibold text-lg text-gray-900">{event.name}</h3>
                <p className="text-gray-600 mt-1 line-clamp-2">{event.description}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FaCalendarAlt className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaClock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="w-4 h-4" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaUsers className="w-4 h-4" />
                  <span>{event.speakers.join(', ')}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {event.agenda.slice(0, 3).map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <a
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <FaLink className="w-4 h-4" />
                  <span>Registration Link</span>
                </a>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    window.open(event.registrationLink, '_blank')
                  }}
                >
                  Register Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 