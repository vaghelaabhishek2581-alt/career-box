"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Building2, ArrowRight } from "lucide-react"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      duration: 0.5
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
}

export function TopColleges() {
  return (
    <div>
      <h2 className="text-sm font-medium mb-5 flex items-center gap-2 text-gray-900 dark:text-white">
        <Building2 className="w-4 h-4 text-purple-600" />
        Top Colleges
      </h2>
      <motion.div className="space-y-4" variants={container}>
        {[
          {
            title: "Gujarat Techno University, Ahmedabad",
            location: "Mumbai, Maharashtra",
            rating: 4.9,
            image: ""
          },
          {
            title: "BITS Pilani",
            location: "Pilani, Rajasthan",
            rating: 4.8,
            image: ""
          }
        ].map((college, i) => (
          <motion.div key={i} variants={item}>
            <Card className="cardStyle p-[20px] group">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={college.image ? college.image : '/images/avatars/no-university-rounded.svg'} alt={college.title} className="w-full h-full object-contain border-[1px] border-gray-400 rounded-full" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow pr-2">
                      <h3 className="text-sm font-medium leading-snug text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{college.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{college.location}</p>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 text-xs">
                        {college.rating} ★
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 w-full rounded-full justify-between">
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
