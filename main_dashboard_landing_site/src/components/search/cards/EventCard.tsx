"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, MapPin, Users, Bookmark } from "lucide-react"
import { EventResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import EventRegistrationDialog from "../dialog/EventRegistrationDialog"
import { useToast } from "@/hooks/use-toast"
interface EventCardProps {
  event: EventResult
}
export function EventCard({ event }: EventCardProps) {
  const [isRegistrationDialogOpen, setIsRegistrationDialogOpen] = useState(false)
  const { toast } = useToast()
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
    if (!isRegistrationDialogOpen) {
      window.location.href = `/event/${event.id}`
    }
  }
  const handleRegistrationSuccess = () => {
    toast({
      title: "Registration Successful!",
      description: `You have successfully registered for ${event.title}. Check your email for confirmation.`,
      duration: 5000,
    })
    setIsRegistrationDialogOpen(false)
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[120px] h-[120px] flex-shrink-0">
            <img
              src={event.image ? event.image : '/images/avatars/no-avatar.svg'}
              alt={event.title}
              className="w-full h-full object-contain bg-contain"
            />
            {event.featured && (
              <Badge
                className="absolute -top-2 -right-2 bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={handleCardClick} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span>{event.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>{event.location}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge
                  variant={event.status === "Live" ? "default" : event.status === "Upcoming" ? "secondary" : "outline"}
                  className={`px-2 py-1 rounded-full ${event.status === "Live"
                      ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                      : event.status === "Upcoming"
                        ? "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                >
                  {event.status}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <Users className="w-4 h-4" />
                  <span>{event.attendees} attendees</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="rounded-full border-orange-200 text-orange-600 dark:border-orange-800 dark:text-orange-400"
                >
                  {event.etype}
                </Badge>
                <Badge
                  variant="outline"
                  className="rounded-full border-orange-200 text-orange-600 dark:border-orange-800 dark:text-orange-400"
                >
                  {event.entryFee === "0" ? "Free Entry" : event.entryFee}
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-4 border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSave().then()
                  }}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </Button>
                <Button
                  className="rounded-full px-5 bg-orange-600 text-white hover:bg-orange-700 dark:bg-orange-600 dark:hover:bg-orange-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsRegistrationDialogOpen(true)
                  }}
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <EventRegistrationDialog
        open={isRegistrationDialogOpen}
        onOpenChange={setIsRegistrationDialogOpen}
        eventTitle={event.title}
        eventDate={event.date}
        eventTime={event.time}
        eventLocation={event.location}
        eventImage={event.image}
        onSave={handleRegistrationSuccess}
      />
    </div>
  )
}
