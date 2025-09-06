"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { TrendingUp, Users, ArrowRight } from "lucide-react"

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

export function MostViewed() {
  return (
    <div>
      <h2 className="text-sm font-medium mb-5 flex items-center gap-2 text-gray-900 dark:text-white">
        <TrendingUp className="w-4 h-4 text-blue-600" />
        Most Viewed
      </h2>
      <motion.div className="space-y-3" variants={container} initial="hidden" animate="show">
        {[
          {
            type: "Course",
            title: "Advanced Data Science and Machine Learning Bootcamp",
            views: "125k",
            time: "2 days ago",
            variants: item
          },
          {
            type: "College",
            title: "Top Engineering Colleges in India - Complete Guide 2025",
            views: "98k",
            time: "1 week ago",
            variants: item
          },
          {
            type: "Career",
            title: "How to Become a Full Stack Developer in 2025",
            views: "76k",
            time: "3 days ago",
            variants: item
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            variants={item.variants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="transform-gpu"
          >
            <Card className="cardStyle px-[20px] py-[20px] group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge 
                    variant="outline" 
                    className="text-xs px-2.5 py-0.5 rounded-full font-medium border-blue-200 text-blue-600 dark:border-blue-800 dark:text-blue-400"
                  >
                    {item.type}
                  </Badge>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <Users className="w-3.5 h-3.5" />
                    <span className="font-medium">{item.views} views</span>
                    <span className="text-gray-300 dark:text-gray-600">•</span>
                    <span>{item.time}</span>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2">
                  {item.title}
                </h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full justify-between text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 rounded-full"
                >
                  Read More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
