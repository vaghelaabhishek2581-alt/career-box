// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Search, X } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useAppDispatch } from "@/store/store";
// import { getSearch } from "@/store/slices/searchSlice";

// export default function SearchBar() {
//   const router = useRouter();
//   const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [recentSearches, setRecentSearches] = useState<string[]>([
//     "Web Development",
//     "Data Science",
//     "UX Design",
//     "Digital Marketing",
//   ]);
//   const [suggestions, setSuggestions] = useState<string[]>([]);
//   const searchRef = useRef<HTMLDivElement>(null);
//   const dispatch = useAppDispatch();
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         searchRef.current &&
//         !searchRef.current.contains(event.target as Node)
//       ) {
//         setSearchDrawerOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const clearSearch = (e?: React.MouseEvent) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     setSearchQuery("");
//     setSuggestions([]);
//   };

//   const handleSearchSelect = (search: string) => {
//     setSearchQuery(search);
//     setSearchDrawerOpen(false);
//     if (!recentSearches.includes(search)) {
//       setRecentSearches((prev) => [search, ...prev.slice(0, 4)]);
//     }
//     dispatch(getSearch(search));
//     // onSearch?.(search);
//     navigateToSearch(search);
//   };

//   const handleSearchChange = (value: string) => {
//     setSearchQuery(value);
//     if (value.length >= 3) {
//       const mockSuggestions = [
//         `${value} Jobs`,
//         `${value} Courses`,
//         `${value} Skills`,
//         `${value} Companies`,
//       ];
//       setSuggestions(mockSuggestions);
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSearchFocus = () => {
//     setSearchDrawerOpen(true);
//   };

//   const navigateToSearch = (query: string) => {
//     if (query.trim()) {
//       const searchParams = new URLSearchParams();
//       searchParams.set("q", query);
//       searchParams.set("category", "all");
//       // router.push(`/user/search?${searchParams.toString()}`);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter" && searchQuery.trim()) {
//       setSearchDrawerOpen(false);
//       if (!recentSearches.includes(searchQuery)) {
//         setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
//       }
//       navigateToSearch(searchQuery);
//     }
//   };

//   return (
//     <div ref={searchRef} className="relative w-full max-w-full">
//       <motion.div className="relative w-full">
//         <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500 pointer-events-none outline-0" />
//         <input
//           autoComplete="nope"
//           type="text"
//           placeholder="Search jobs, courses, skills..."
//           value={searchQuery}
//           onChange={(e) => handleSearchChange(e.target.value)}
//           onFocus={handleSearchFocus}
//           onKeyDown={handleKeyPress}
//           className="w-full px-10 py-2.5 rounded-full text-[18px] font-normal outline-0 bg-gray-50 focus:bg-emerald-50 "
//         />
//         {searchQuery && (
//           <button
//             onClick={clearSearch}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//           >
//             <X className="h-4 w-4 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300" />
//           </button>
//         )}
//       </motion.div>

//       <AnimatePresence>
//         {searchDrawerOpen && (
//           <motion.div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
//             <div className="p-4">
//               {suggestions.length > 0 ? (
//                 <div>
//                   <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
//                     Suggestions
//                   </h4>
//                   <div className="space-y-1">
//                     {suggestions.map((suggestion) => (
//                       <button
//                         key={suggestion}
//                         onClick={() => handleSearchSelect(suggestion)}
//                         className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors"
//                       >
//                         {suggestion}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               ) : (
//                 recentSearches.length > 0 && (
//                   <div>
//                     <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
//                       Recent Searches
//                     </h4>
//                     <div className="space-y-1">
//                       {recentSearches.map((search) => (
//                         <button
//                           key={search}
//                           onClick={() => handleSearchSelect(search)}
//                           className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors"
//                         >
//                           {search}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  getSearch,
  getSearchSuggestions,
  selectSearchSuggestions,
} from "@/store/slices/searchSlice";
import debounce from "lodash.debounce";

export default function SearchBar() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const suggestions: any = useAppSelector(selectSearchSuggestions);
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Web Development",
    "Data Science",
    "UX Design",
    "Digital Marketing",
  ]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close drawer on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchDrawerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced dispatch of suggestion-thunk
  // (you can tweak the wait time or drop debounce if you like)
  const debouncedSuggest = useCallback(
    debounce((q: any) => {
      dispatch(getSearchSuggestions(q));
    }, 300),
    []
  );

  // Whenever searchQuery changes, fetch suggestions if length ≥ 3
  useEffect(() => {
    if (searchQuery.length >= 3) {
      debouncedSuggest(searchQuery);
    }
  }, [searchQuery, debouncedSuggest]);

  const clearSearch = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setSearchQuery("");
    // Optionally clear suggestions in redux or local
  };

  const navigateToSearch = (query: string) => {
    const params = new URLSearchParams({ q: query, category: "all" });
    router.push(`/user/search?${params.toString()}`);
  };

  const handleSearchSelect = (search: string) => {
    setSearchQuery(search);
    setSearchDrawerOpen(false);
    if (!recentSearches.includes(search)) {
      setRecentSearches((prev) => [search, ...prev.slice(0, 4)]);
    }
    dispatch(getSearch({ category: "all", search }));
    navigateToSearch(search);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      setSearchDrawerOpen(false);
      if (!recentSearches.includes(searchQuery)) {
        setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
      }
      dispatch(getSearch(searchQuery));
      navigateToSearch(searchQuery);
    }
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-full">
      <motion.div className="relative w-full">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
        <input
          autoComplete="off"
          type="text"
          placeholder="Search jobs, courses, skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setSearchDrawerOpen(true)}
          onKeyDown={handleKeyPress}
          className="w-full px-10 py-2.5 rounded-full text-[18px] bg-gray-50 focus:bg-emerald-50 outline-none"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </motion.div>

      <AnimatePresence>
        {searchDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border overflow-hidden z-50"
          >
            <div className="p-4">
              {suggestions?.length > 0 ? (
                <>
                  <h4 className="text-xs font-medium text-gray-500 mb-2">
                    Suggestions
                  </h4>
                  <div className="space-y-1">
                    {suggestions.map((s: any) => (
                      <button
                        key={s.name}
                        onClick={() => handleSearchSelect(s.name)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-full"
                      >
                        {s.name}
                        <span className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group">
                          {s.type}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h4 className="text-xs font-medium text-gray-500 mb-2">
                    Recent Searches
                  </h4>
                  <div className="space-y-1">
                    {recentSearches.map((r) => (
                      <button
                        key={r}
                        onClick={() => handleSearchSelect(r)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-full"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
