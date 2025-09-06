"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { TrendingUp, Search, ArrowRight } from "lucide-react"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
}

export function TrendingSearches() {
  return (
      <Card className="cardStyle px-[20px] py-[20px] group">
      <h2 className="text-[15px] font-medium text-gray-900 dark:text-white flex items-center gap-2 mb-5">
        <TrendingUp className="w-4 h-4 text-purple-600" />
        Trending Searches
      </h2>
      <motion.div className="space-y-3" variants={container}>
        {[
          "Data Science Course",
          "MBA Colleges in Mumbai",
          "Engineering Colleges",
          "UPSC Coaching"
        ].map((search, i) => (
          <motion.div
            key={i}
            variants={item}
            className="group cursor-pointer"
          >
            <div className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {search}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  )
}
