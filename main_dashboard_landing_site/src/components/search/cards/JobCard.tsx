"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MapPin, Building2, Clock, Briefcase, Bookmark } from "lucide-react"
import { JobResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import JobApplyDialog from "../dialog/JobApplyDialog"
import { useToast } from "@/hooks/use-toast"
interface JobCardProps {
  job: JobResult
}
export function JobCard({ job }: JobCardProps) {
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false)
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
    if (!isApplyDialogOpen) {
      window.location.href = `/job/${job.id}`
    }
  }
  const handleApplicationSuccess = () => {
    toast({
      title: "Application Submitted!",
      description: `Your application for ${job.title} at ${job.company} has been submitted successfully.`,
      duration: 5000,
    })
    setIsApplyDialogOpen(false)
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={job.image ? job.image : '/images/avatars/no-university.svg'}
              alt={job.name}
              className="w-full h-full object-contain bg-contain"
            />
            {job.featured && (
              <Badge
                className="absolute -top-2 -right-2 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={handleCardClick} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <Building2 className="w-4 h-4 text-blue-500" />
                  <span>{job.company}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{job.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="rounded-full border-blue-200 text-blue-600 dark:border-blue-800 dark:text-blue-400"
                >
                  {job.jobType}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${isSaved ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'} hover:text-blue-600 dark:hover:text-blue-400`}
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
                <p className="text-sm font-medium text-gray-900 dark:text-white">Experience</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <Briefcase className="w-4 h-4 text-blue-500" />
                  <span>{job.experience}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Salary</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <span>{job.salary}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Posted</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>{job.postedDate}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {job.applications ? `${job.applications} applications` : 'No applications yet'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = `/job/${job.id}`
                  }}
                >
                  Learn More
                </Button>
                <Button
                  className="rounded-full px-5 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsApplyDialogOpen(true)
                  }}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <JobApplyDialog
        open={isApplyDialogOpen}
        onOpenChange={setIsApplyDialogOpen}
        jobTitle={job.title}
        companyName={job.company}
        companyImage={job.image}
        location={job.location}
        salary={job.salary}
        onSave={handleApplicationSuccess}
      />
    </div>
  )
}
