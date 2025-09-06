"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Sparkles, Star, MapPin } from "lucide-react"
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
export function Sponsored() {
  return (
    <div>
      <h2 className="text-sm font-medium mb-5 flex items-center gap-2 text-gray-900 dark:text-white">
        <Sparkles className="w-4 h-4 text-blue-600" />
        Sponsored
      </h2>
      <motion.div className="space-y-5" variants={container}>
        {[
          {
            image: "",
            title: "Gujarat Technological University, Ahmedabad",
            description: "Top Engineering College with 100% Placement",
            rating: 4.8,
            location: "Vadodara, Gujarat",
            tag: "Featured",
            action: "Apply Now"
          },
          {
            image: "",
            title: "IIM Skills",
            description: "Master Digital Marketing & Content Writing",
            location: "Online + Offline",
            rating: 4.9,
            tag: "Trending",
            action: "Enroll Now"
          }
        ].map((ad, i) => (
          <motion.div
            key={i}
            variants={item}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="transform-gpu"
          >
            <Card className="cardStyle px-[10px] py-[5px] group">
              <div className="relative">
                <img
                  src={ad.image ? ad.image : '/images/avatars/no-university-ractangle.svg'}
                  alt={ad.title}
                  className="w-full h-40 object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <Badge
                  variant="secondary"
                  className="absolute top-4 right-4 bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400 text-xs font-medium px-3 py-1 rounded-full shadow-sm backdrop-blur-sm"
                >
                  {ad.tag}
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-sm font-medium leading-snug text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {ad.title}
                  </h3>
                  <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-400">{ad.rating}</span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 mb-3">{ad.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  {ad.location}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full h-9 rounded-full border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20 font-medium transition-all duration-300"
                >
                  {ad.action}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
