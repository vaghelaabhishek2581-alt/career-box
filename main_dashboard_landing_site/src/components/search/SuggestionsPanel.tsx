"use client"

import { motion } from "framer-motion"
import { Sponsored } from "./Suggestions/Sponsored"
import { TopColleges } from "./Suggestions/TopColleges"
import { SimilarSearches } from "./Suggestions/SimilarSearches"
import { FeaturedInstitutions } from "./Suggestions/FeaturedInstitutions"
import { MostViewed } from "./Suggestions/MostViewed"
import { LatestUpdates } from "./Suggestions/LatestUpdates"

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

export function SuggestionsPanel() {
  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="w-[320px] space-y-8"
    >
      <Sponsored />
      <FeaturedInstitutions />
      <TopColleges />
      <SimilarSearches />
      <MostViewed />
      <LatestUpdates />
    </motion.div>
  )
}