"use client"

import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { motion } from "framer-motion"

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

export function RelatedCategories() {
  return (
      <Card className="cardStyle px-[20px] py-[20px] group">
      <h2 className="text-[15px] font-medium text-gray-900 dark:text-white mb-4">Related Categories</h2>
      <ScrollArea className="h-[280px] pr-4">
        <motion.div className="space-y-6" variants={container}>
          {[
            {
              title: "Colleges",
              items: ["Engineering Colleges", "Medical Colleges", "Business Schools", "Design Institutes"]
            },
            {
              title: "Courses",
              items: ["B.Tech Programs", "MBA Programs", "MBBS", "BCA", "MCA"]
            },
            {
              title: "Exams",
              items: ["JEE Main", "NEET", "CAT", "GATE", "GMAT"]
            }
          ].map((category, i) => (
            <motion.div key={i} variants={item} className="space-y-3">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">{category.title}</h3>
              <div className="space-y-2">
                {category.items.map((item, j) => (
                  <motion.p
                    key={j}
                    whileHover={{ x: 4 }}
                    className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer pl-2 border-l-2 border-transparent hover:border-blue-600 dark:hover:border-blue-400 transition-all"
                  >
                    {item}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </ScrollArea>
    </Card>
  )
}
