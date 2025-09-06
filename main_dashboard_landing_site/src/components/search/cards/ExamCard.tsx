"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Users, Globe, Bookmark } from "lucide-react"
import { ExamResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import ExamRegistrationDialog from "../dialog/ExamRegistrationDialog"
import { useToast } from "@/hooks/use-toast"
interface ExamCardProps {
  exam: ExamResult;
}
export function ExamCard({ exam }: ExamCardProps) {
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
      window.location.href = `/exam/${exam.id}`
    }
  }
  const handleRegistrationSuccess = () => {
    toast({
      title: "Registration Successful!",
      description: `You have successfully registered for ${exam.title}. Check your email for confirmation.`,
      duration: 5000,
    })
    setIsRegistrationDialogOpen(false)
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={exam.image ? exam.image : '/images/avatars/no-university.svg'}
              alt={exam.title}
              className="w-full h-full object-contain bg-contain"
            />
            {exam.featured && (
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
                  {exam.title}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <Globe className="w-4 h-4" />
                  <span>{exam.mode}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <Badge className="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 text-xs rounded-full">
                    Registration Open
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  className="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 px-2 py-1 rounded-full text-sm"
                >
                  {exam.rating} ★
                </Badge>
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
            <div className="grid grid-cols-4 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Exam Date</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{exam.date}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Registration Deadline</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{exam.registrationDeadline}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Mode</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{exam.mode}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Eligibility</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{exam.eligibility}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  10K+ students registered
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-indigo-200 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-400 dark:hover:bg-indigo-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = `/exam/${exam.id}`
                  }}
                >
                  Learn More
                </Button>
                <Button
                  className="rounded-full px-5 bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 transition-colors"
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
      <ExamRegistrationDialog
        open={isRegistrationDialogOpen}
        onOpenChange={(open) => {
          setIsRegistrationDialogOpen(open)
        }}
        examTitle={exam.title}
        examDate={exam.date}
        examMode={exam.mode}
        registrationDeadline={exam.registrationDeadline}
        onSave={handleRegistrationSuccess}
      />
    </div>
  )
}
