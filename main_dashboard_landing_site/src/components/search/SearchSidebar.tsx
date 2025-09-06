import React from 'react';
import { motion } from "framer-motion";
import { SearchResultsSummary } from "./sidebar/SearchResultsSummary";
import { TrendingSearches } from "./sidebar/TrendingSearches";
import { RecentSearches } from "./sidebar/RecentSearches";
import { RelatedCategories } from "./sidebar/RelatedCategories";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function SearchSidebar({ handleFilter }: { handleFilter: (label: string) => void }) {
  return (
    <div className="w-72 space-y-6">
      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="space-y-4"
      >
        <SearchResultsSummary handleFilter={handleFilter} />
        <TrendingSearches />
        <RecentSearches />
        <RelatedCategories />
      </motion.div>
    </div>
  );
}