"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MapPin, Building2, Briefcase } from "lucide-react"
import { CompanyResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import React from "react";
interface CompanyCardProps {
  company: CompanyResult;
}
export function CompanyCard({ company }: CompanyCardProps) {
  const { isActive: isFollowing, toggle: toggleFollow } = useInteraction({
    type: "follow",
    onToggle: async (newState) => {
      // TODO: Implement follow functionality
    }
  })
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={company.logo ? company.logo : '/images/avatars/no-university.svg'}
              alt={company.name}
              className="w-full h-full object-contain bg-contain"
            />
            {company.featured && (
              <Badge
                className="absolute top-2 right-2 bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={(e) => {
                  e.stopPropagation()
                  window.location.href = `/company/${company.id}`
                }} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {company.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{company.location}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <Building2 className="w-4 h-4" />
                  <span>{company.industry}</span>
                </div>
              </div>
              <Badge
                className="bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400 px-2 py-1 rounded-full"
              >
                {company.rating} ★
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Company Size</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{company.size}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Founded</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{company.founded}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Type</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{company.cotype}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {company.openPositions} open positions
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-purple-200 text-purple-600 hover:bg-purple-50 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = `/company/${company.id}/jobs`
                  }}
                >
                  View Jobs
                </Button>
                <Button
                  className={`rounded-full px-5 ${isFollowing
                      ? 'bg-purple-100 text-purple-600 hover:bg-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/30'
                      : 'bg-purple-600 text-white hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-700'
                    } transition-colors`}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFollow().then()
                  }}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
