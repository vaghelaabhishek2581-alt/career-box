"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MapPin, Clock, Star, Shield, Bookmark } from "lucide-react"
import { ServiceResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import { ServiceBookingDialog } from "../dialog/ServiceBookingDialog"
interface ServiceCardProps {
  service: ServiceResult;
}
export function ServiceCard({ service }: ServiceCardProps) {
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false)
  const { isActive: isSaved, toggle: toggleSave } = useInteraction({
    type: "save",
    onToggle: async (newState) => {
      // TODO: Implement save functionality
    }
  })
  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking a button
    if ((e.target as HTMLElement).closest('button')) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    // Only navigate if dialog is not open
    if (!isBookingDialogOpen) {
      window.location.href = `/service/${service.id}`
    }
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[120px] h-[120px] flex-shrink-0">
            <img
              src={service.image ? service.image : '/images/avatars/no-services.svg'}
              alt={service.title}
              className="w-full h-full object-contain bg-contain"
            />
            {service.featured && (
              <Badge
                className="absolute top-2 right-2 bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={handleCardClick} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{service.location}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <Badge
                    className="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 text-xs rounded-full"
                  >
                    {service.category}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-indigo-500 dark:text-indigo-400 fill-current" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">{service.rating}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">({service.reviewCount})</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${isSaved ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'} hover:text-indigo-600 dark:hover:text-indigo-400`}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSave().then()
                  }}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Starting Price</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">₹{service.startingPrice}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Duration</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Experience</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{service.experience}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Verified Provider
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-indigo-200 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-400 dark:hover:bg-indigo-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = `/service/${service.id}`
                  }}
                >
                  View Details
                </Button>
                <Button
                  className="rounded-full px-5 bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsBookingDialogOpen(true)
                  }}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <ServiceBookingDialog
        open={isBookingDialogOpen}
        onOpenChange={setIsBookingDialogOpen}
        serviceTitle={service.title}
        servicePrice={service.startingPrice}
        serviceDuration={service.duration}
        serviceImage={service.image}
        onSave={(formData) => {
          // Implement booking logic here
          setIsBookingDialogOpen(false)
          // Optionally, add a toast or notification
        }}
      />
    </div>
  )
}
