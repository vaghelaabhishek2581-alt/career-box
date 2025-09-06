import MainHeader from '@/components/ui/main-title'
import React from 'react'

interface HighlightsSectionProps {
  stats: {
    value: string
    label: string
  }[]
}

export default function HighlightsSection({ stats }: HighlightsSectionProps) {
  return (
    <div className=" space-y-4">
      <MainHeader klass="cardHeading" title="Key Highlights"></MainHeader>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-4 bg-gray-50 rounded-lg cardStyle">
            <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
