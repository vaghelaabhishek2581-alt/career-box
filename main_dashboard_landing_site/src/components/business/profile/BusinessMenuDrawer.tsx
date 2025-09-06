'use client'

import React from 'react'
import { FaEnvelope, FaFlag, FaPlus } from 'react-icons/fa'

interface BusinessMenuDrawerProps {
  isOpen: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLButtonElement | null>
}

export default function BusinessMenuDrawer({ isOpen, onClose, anchorRef }: BusinessMenuDrawerProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-transparent" onClick={onClose} />
      
      {/* Dropdown Menu */}
      <div 
        className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200"
        style={{
          top: anchorRef.current ? anchorRef.current.getBoundingClientRect().bottom + 5 : 0,
          right: anchorRef.current ? window.innerWidth - anchorRef.current.getBoundingClientRect().right : 0
        }}
      >
        <div className="py-1">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 flex items-center gap-3 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <FaEnvelope className="w-4 h-4" />
            <span className="text-sm">Send Message</span>
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 flex items-center gap-3 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <FaFlag className="w-4 h-4" />
            <span className="text-sm">Report Organization</span>
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-2 flex items-center gap-3 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <FaPlus className="w-4 h-4" />
            <span className="text-sm">Create New Page</span>
          </button>
        </div>
      </div>
    </div>
  )
} 