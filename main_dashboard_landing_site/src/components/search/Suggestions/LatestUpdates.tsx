"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Clock, ArrowRight } from "lucide-react"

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

export function LatestUpdates() {
  return (
    <div>
      <h2 className="text-sm font-medium mb-5 flex items-center gap-2 text-gray-900 dark:text-white">
        <Clock className="w-4 h-4 text-purple-600" />
        Latest Updates
      </h2>
      <motion.div className="space-y-3" variants={container}>
        {[
          {
            title: "JEE Main 2025 Registration Starts",
            description: "Last date to apply is March 15, 2025. Apply now to secure your spot.",
            type: "Exam",
            time: "2 hours ago",
            urgent: true
          },
          {
            title: "GATE 2025 Results Announced",
            description: "Check your results on the official GATE portal. Counselling starts next week.",
            type: "Results",
            time: "1 day ago",
            urgent: false
          },
          {
            title: "New B.Tech Specializations",
            description: "IITs introduce AI and Quantum Computing specializations for 2025 batch.",
            type: "Academic",
            time: "3 days ago",
            urgent: false
          }
        ].map((update, i) => (
          <motion.div
            key={i}
            variants={item}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="transform-gpu"
          >
            <Card className="cardStyle px-[20px] py-[20px] group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                        update.urgent 
                          ? 'border-red-200 text-red-600 dark:border-red-800 dark:text-red-400'
                          : 'border-purple-200 text-purple-600 dark:border-purple-800 dark:text-purple-400'
                      }`}
                    >
                      {update.type}
                    </Badge>
                    {update.urgent && (
                      <Badge className="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{update.time}</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    {update.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                    {update.description}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 rounded-full"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20 rounded-full"
                  >
                    Share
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
