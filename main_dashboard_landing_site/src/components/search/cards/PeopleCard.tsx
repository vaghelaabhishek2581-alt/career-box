"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MapPin, Star, MessageCircle } from "lucide-react"
import { PeopleResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import MessageDialog from "../dialog/MessageDialog"
import { useToast } from "@/hooks/use-toast"
interface PeopleCardProps {
  person?: PeopleResult
  people?: PeopleResult
}
export function PeopleCard({ person, people }: PeopleCardProps) {
  // Use people if person is not provided
  const personData = person || people
  // If no data is provided, return null
  if (!personData) {
    return null
  }
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false)
  const { toast } = useToast()
  // Ensure default values for all properties
  const {
    id = '',
    name = 'Unknown',
    title = '',
    company = '',
    location = '',
    image = '/placeholder-avatar.png',
    featured = false,
    rating = 0,
    connections = 0,
    mutualConnections = 0,
  } = personData || {}
  const { isActive: isConnected, toggle: toggleConnect } = useInteraction({
    type: "connect",
    onToggle: async (newState) => {
      // TODO: Implement connect functionality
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
    if (!isMessageDialogOpen) {
      window.location.href = `/profile/${id}`
    }
  }
  const handleMessageSuccess = () => {
    toast({
      title: "Message Sent!",
      description: `Your message has been sent to ${name}.`,
      duration: 5000,
    })
    setIsMessageDialogOpen(false)
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full rounded-full object-cover border-2 border-gray-100 dark:border-gray-700"
            />
            {featured && (
              <Badge
                className="absolute -top-2 -right-2 bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={handleCardClick} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">{title}</p>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{location}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <span>{company}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-violet-50 dark:bg-violet-900/20 px-2.5 py-1 rounded-full">
                <Star className="w-4 h-4 fill-violet-500 text-violet-500 dark:fill-violet-400 dark:text-violet-400" />
                <span className="font-medium text-violet-600 dark:text-violet-400">{rating}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Connections</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{connections}+ connections</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Skills</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {personData.skills && personData.skills.slice(0, 3).map((skill, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-[10px] rounded-full border-violet-200 text-violet-600 dark:border-violet-800 dark:text-violet-400 px-2 py-0.5"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {personData.skills && personData.skills.length > 3 && (
                    <Badge
                      variant="outline"
                      className="text-[10px] rounded-full border-violet-200 text-violet-600 dark:border-violet-800 dark:text-violet-400 px-2 py-0.5"
                    >
                      +{personData.skills.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      src={`/images/avatars/avatar${i}.png`}
                      alt="Connection"
                      className="w-[30px] h-[30px] rounded-full border-2 border-white dark:border-gray-800"
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-900 dark:text-white">{mutualConnections}</span> mutual connections
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-violet-200 text-violet-600 hover:bg-violet-50 dark:border-violet-800 dark:text-violet-400 dark:hover:bg-violet-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsMessageDialogOpen(true)
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button
                  className={`rounded-full px-5 ${isConnected
                      ? 'bg-violet-100 text-violet-600 hover:bg-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:hover:bg-violet-900/30'
                      : 'bg-violet-600 text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-700'
                    } transition-colors`}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleConnect().then()
                  }}
                >
                  {isConnected ? 'Connected' : 'Connect'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <MessageDialog
        open={isMessageDialogOpen}
        onOpenChange={setIsMessageDialogOpen}
        recipientName={name}
        recipientTitle={title}
        recipientImage={image}
        onSave={handleMessageSuccess}
      />
    </div>
  )
}
