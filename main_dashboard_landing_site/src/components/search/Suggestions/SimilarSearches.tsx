"use client"

import { motion } from "framer-motion"
import { TrendingUp, ArrowRight } from "lucide-react"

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

export function SimilarSearches() {
  return (
    <div>
      <h2 className="font-medium mb-5 flex items-center gap-2 text-base text-gray-900 dark:text-white">
        <TrendingUp className="w-5 h-5 text-green-600" />
        Similar Searches
      </h2>
      <motion.div className="space-y-2" variants={container}>
        {[
          "Engineering Colleges in Mumbai",
          "Best MBA Colleges",
          "Computer Science Courses",
          "Top Medical Colleges"
        ].map((search, i) => (
          <motion.div
            key={i}
            variants={item}
            className="group cursor-pointer"
          >
            <div className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {search}
              </span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
