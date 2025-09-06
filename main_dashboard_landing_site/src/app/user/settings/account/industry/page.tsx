"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import {
  Briefcase,
  Building2,
  PlusCircle,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import {PageHeading} from "@/components/settings/page-heading";
const INDUSTRY_OPTIONS = [
  "Healthcare", 
  "Technology", 
  "Finance", 
  "Education", 
  "Manufacturing", 
  "Retail", 
  "Consulting", 
  "Other"
]

const POSITION_OPTIONS = [
  "Admin Manager at Zydus Hospital",
  "Software Engineer at Tech Corp",
  "Marketing Specialist at Global Inc",
  "Financial Analyst at Bank Ltd",
  "Teacher at Education Center"
]

export default function IndustryPage() {
  const [currentPosition, setCurrentPosition] = useState("")
  const [industry, setIndustry] = useState("")
  const [showOnProfile, setShowOnProfile] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Actual submission logic would go here
    } catch (error) {
      // console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div className="mx-auto p-[25px]">

      <div className="mb-[10px]">
        <PageHeading
            required={true}
            req={false}
            path="/user/settings"
            title="Current Position & Industry"
            icon={Briefcase}
            description=""
            iconColor="text-blue-700"
            mainTitleStyle="text-blue-700 text-[30px] font-medium"
            backIconStyle="text-blue-700"
        ></PageHeading>
      </div>
      <Card className="rounded-[16px] border border-gray-100 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="p-6 space-y-6">
          <form autoComplete="off" onSubmit={handleSubmit} className="space-y-6">
            {/* Current Position */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300">
                <Briefcase className="mr-2 h-4 w-4 text-blue-500" />
                Current Position
              </label>
              <Select 
                value={currentPosition} 
                onValueChange={setCurrentPosition}
              >
                <SelectTrigger className="rounded-xl border-2 border-blue-100/50 transition-all focus:border-blue-300 dark:border-gray-700/50 dark:focus:border-blue-600">
                  <SelectValue 
                    placeholder="Select your current position" 
                    className="text-gray-500"
                  />
                </SelectTrigger>
                <SelectContent>
                  {POSITION_OPTIONS.map((position) => (
                    <SelectItem 
                      key={position} 
                      value={position}
                      className="transition-colors hover:bg-blue-50 dark:hover:bg-gray-700"
                    >
                      {position}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button 
                type="button" 
                variant="outline" 
                className="mt-2 flex w-full items-center justify-center rounded-xl border-2 border-blue-100/50 transition-colors space-x-2 hover:bg-blue-50 dark:border-gray-700/50 dark:hover:bg-gray-700"
              >
                <PlusCircle className="h-5 w-5 text-blue-500" />
                <span>Add New Position</span>
              </Button>
            </div>

            {/* Current Industry */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300">
                <Building2 className="mr-2 h-4 w-4 text-green-500" />
                Current Industry
              </label>
              <Select 
                value={industry} 
                onValueChange={setIndustry}
              >
                <SelectTrigger className="rounded-xl border-2 border-green-100/50 transition-all focus:border-green-300 dark:border-gray-700/50 dark:focus:border-green-600">
                  <SelectValue 
                    placeholder="Select your industry" 
                    className="text-gray-500"
                  />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRY_OPTIONS.map((ind) => (
                    <SelectItem 
                      key={ind} 
                      value={ind}
                      className="transition-colors hover:bg-green-50 dark:hover:bg-gray-700"
                    >
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Show on Profile */}
            <div className="flex items-center justify-between rounded-xl bg-blue-50/50 p-3 dark:bg-gray-700/30">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Display on Public Profile
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (Visible to other users)
                </span>
              </div>
              <Switch 
                checked={showOnProfile} 
                onCheckedChange={setShowOnProfile}
                className="data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
              />
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="
                w-full 
                bg-gradient-to-r 
                from-blue-600 
                to-purple-600 
                text-white 
                hover:from-blue-700 
                hover:to-purple-700
                rounded-xl
                shadow-xl
                hover:shadow-2xl
                transition-all
                duration-300
                ease-in-out
              "
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <span>Saving</span>
                  <CheckCircle2 className="animate-pulse" />
                </div>
              ) : (
                "Save Professional Details"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
