// import { useState, useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { SearchCategory } from "@/types/search";

// interface SearchHeaderProps {
//   onCategoryChange: (category: SearchCategory) => void;
//   activeCategory: SearchCategory;
// }

// export function SearchHeader({ onCategoryChange }: SearchHeaderProps) {
//   const [selectedCategory, setSelectedCategory] =
//     useState<SearchCategory | null>(null);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   const categories: { value: SearchCategory; label: string }[] = [
//     { value: "colleges", label: "Colleges" },
//     { value: "courses", label: "Courses" },
//     // { value: "companies", label: "Companies" },
//     { value: "exams", label: "Exams" },
//     // { value: "jobs", label: "Jobs" },
//     // { value: "people", label: "People" },
//     // { value: "events", label: "Events" },
//     // { value: "products", label: "Products" },
//     // { value: "services", label: "Services" },
//   ];

//   const getFilters = (category: SearchCategory) => {
//     switch (category) {
//       case "colleges":
//         return [
//           { key: "location", label: "Location" },
//           { key: "totalFees", label: "Total Fees" },
//           { key: "courseLevel", label: "Course Level" },
//           { key: "examAccepted", label: "Exam Accepted" },
//           { key: "modeOfStudy", label: "Mode of Study" },
//         ];
//       case "courses":
//         return [
//           { key: "location", label: "Location" },
//           { key: "totalFees", label: "Total Fees" },
//           { key: "courseLevel", label: "Course Level" },
//           { key: "examAccepted", label: "Exam Accepted" },
//           { key: "modeOfStudy", label: "Mode of Study" },
//         ];
//       case "services":
//         return [
//           { key: "location", label: "Location" },
//           { key: "priceRange", label: "Price Range" },
//           { key: "ratings", label: "Ratings" },
//           { key: "serviceType", label: "Service Type" },
//           { key: "sub1", label: "sub 1" },
//           { key: "sub2", label: "sub filter 2" },
//           { key: "sub3", label: "Sub filter 3" },
//           { key: "sub4", label: "sub filter 4" },
//         ];
//       case "exams":
//         return [
//           { key: "type", label: "Type" },
//           { key: "language", label: "Language" },
//           { key: "mode", label: "Mode" },
//           { key: "eduLevel", label: "Edu. Level" },
//           { key: "age", label: "Age" },
//           { key: "percentage", label: "Percentage" },
//           { key: "difficultyLevel", label: "Difficulty Level" },
//           { key: "applStatus", label: "Appl. Status" },
//         ];
//       case "companies":
//         return [
//           { key: "location", label: "Location" },
//           { key: "industry", label: "Industry" },
//           { key: "size", label: "Company Size" },
//           { key: "type", label: "Company Type" },
//           { key: "founded", label: "Founded Year" },
//           { key: "rating", label: "Rating" },
//         ];
//       case "jobs":
//         return [
//           { key: "location", label: "Location" },
//           { key: "jobType", label: "Job Type" },
//           { key: "experience", label: "Experience" },
//           { key: "salary", label: "Salary Range" },
//           { key: "company", label: "Company" },
//           { key: "postedDate", label: "Posted Date" },
//         ];
//       case "people":
//         return [
//           { key: "location", label: "Location" },
//           { key: "industry", label: "Industry" },
//           { key: "experience", label: "Experience" },
//           { key: "education", label: "Education" },
//           { key: "skills", label: "Skills" },
//         ];
//       case "events":
//         return [
//           { key: "location", label: "Location" },
//           { key: "eventType", label: "Event Type" },
//           { key: "date", label: "Date" },
//           { key: "entryFee", label: "Entry Fee" },
//           { key: "mode", label: "Mode" },
//         ];
//       case "products":
//         return [
//           { key: "category", label: "Category" },
//           { key: "priceRange", label: "Price Range" },
//           { key: "brand", label: "Brand" },
//           { key: "rating", label: "Rating" },
//           { key: "availability", label: "Availability" },
//         ];
//       default:
//         return [];
//     }
//   };

//   const handleCategoryClick = (category: SearchCategory) => {
//     setSelectedCategory(category);
//     onCategoryChange(category);
//   };

//   const handleScroll = (direction: "left" | "right") => {
//     if (scrollContainerRef.current) {
//       const scrollAmount = 200;
//       const currentScroll = scrollContainerRef.current.scrollLeft;
//       scrollContainerRef.current.scrollTo({
//         left:
//           direction === "left"
//             ? currentScroll - scrollAmount
//             : currentScroll + scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="sticky top-0 bg-white dark:bg-gray-800 shadow-lg z-10 mt-1">
//       <div className="container mx-auto">
//         {selectedCategory === null ? (
//           // Main category options
//           <div className="flex items-center justify-center gap-4 p-4">
//             {categories.map((category) => (
//               <button
//                 key={category.value}
//                 onClick={() => handleCategoryClick(category.value)}
//                 className={cn(
//                   "px-6 py-2 rounded-full text-sm font-normal transition-all border-[1px]",
//                   "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200",
//                   " text-gray-600 border-gray-300"
//                 )}
//               >
//                 {category.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           // Filter options for selected category
//           <div className="px-4 py-3 relative">
//             <div className="flex items-center gap-4">
//               <div className="flex-shrink-0">
//                 <Select
//                   value={selectedCategory}
//                   onValueChange={(value) =>
//                     handleCategoryClick(value as SearchCategory)
//                   }
//                 >
//                   <SelectTrigger
//                     className={cn(
//                       "w-[140px] bg-blue-600 text-white border-blue-600 rounded-full",
//                       "hover:bg-blue-700 hover:border-blue-700 dark:bg-blue-600 dark:border-blue-600",
//                       "dark:hover:bg-blue-700 dark:hover:border-blue-700"
//                     )}
//                   >
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {categories.map((category) => (
//                       <SelectItem
//                         key={category.value}
//                         value={category.value}
//                         className="hover:bg-blue-50 dark:hover:bg-blue-900/20"
//                       >
//                         {category.label}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className={`bg-blue-700 w-[2px] h-[36px]`}>&nbsp;</div>
//               <div className="flex-grow overflow-hidden">
//                 <div
//                   ref={scrollContainerRef}
//                   className="flex gap-4 overflow-x-auto scrollbar-hide"
//                   style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//                 >
//                   {getFilters(selectedCategory).map((filter) => (
//                     <div key={filter.key} className="flex-shrink-0">
//                       <Select>
//                         <SelectTrigger
//                           className={cn(
//                             "w-[140px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-full",
//                             "hover:bg-gray-50 hover:border-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600"
//                           )}
//                         >
//                           <SelectValue placeholder={filter.label} />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="all">
//                             All {filter.label}s
//                           </SelectItem>
//                           <SelectItem value="option1">Option 1</SelectItem>
//                           <SelectItem value="option2">Option 2</SelectItem>
//                           <SelectItem value="option3">Option 3</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="flex-shrink-0 flex gap-2">
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => handleScroll("left")}
//                   className="h-10 w-10 rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/20"
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => handleScroll("right")}
//                   className="h-10 w-10 rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/20"
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// import { useState, useRef, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { SearchCategory } from "@/types/search";

// type FilterOption = { value: string; label: string };
// type ApiFilters = { [key: string]: FilterOption[] | undefined };

// const FILTER_LABELS: Record<string, string> = {
//   location: "Location",
//   totalFees: "Total Fees",
//   courseLevel: "Course Level",
//   examAccepted: "Exam Accepted",
//   modeOfStudy: "Mode of Study",
// };

// interface SearchHeaderProps {
//   onCategoryChange: (category: SearchCategory) => void;
//   activeCategory: SearchCategory;
//   filters: ApiFilters | null;
//   selectedFilters: Record<string, string>;
//   onFilterChange: (filterKey: string, value: string) => void;
// }

// export function SearchHeader({
//   onCategoryChange,
//   activeCategory,
//   filters,
//   selectedFilters,
//   onFilterChange,
// }: SearchHeaderProps) {
//   const [isCategoryView, setIsCategoryView] = useState(true);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     // When activeCategory is set by parent, switch to the filter view
//     if (activeCategory) {
//       setIsCategoryView(false);
//     }
//   }, [activeCategory]);

//   const categories: { value: SearchCategory; label: string }[] = [
//     { value: "colleges", label: "Colleges" },
//     { value: "courses", label: "Courses" },
//     // { value: "companies", label: "Companies" },
//     { value: "exams", label: "Exams" },
//     // { value: "jobs", label: "Jobs" },
//     // { value: "people", label: "People" },
//     // { value: "events", label: "Events" },
//     // { value: "products", label: "Products" },
//     // { value: "services", label: "Services" },
//   ];

//   const handleCategoryClick = (category: SearchCategory) => {
//     onCategoryChange(category);
//     setIsCategoryView(false);
//   };

//   const handleScroll = (direction: "left" | "right") => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({
//         left: direction === "left" ? -200 : 200,
//         behavior: "smooth",
//       });
//     }
//   };

//   const renderFilterSelects = () => {
//     if (!filters || Object.keys(filters).length === 0) {
//       return (
//         <div className="text-gray-500 p-2">
//           No filters available for this search.
//         </div>
//       );
//     }
//     return Object.entries(filters).map(([key, options]) => {
//       if (!options || options.length === 0) return null;
//       const placeholder = FILTER_LABELS[key] || key;
//       return (
//         <div key={key} className="flex-shrink-0">
//           <Select
//             value={selectedFilters[key] || ""}
//             onValueChange={(value) =>
//               onFilterChange(key, value === "all" ? "" : value)
//             }
//           >
//             <SelectTrigger className="w-[160px] rounded-full">
//               <SelectValue placeholder={placeholder} />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All {placeholder}</SelectItem>
//               {options.map((option) => (
//                 <SelectItem key={option.value} value={option.value}>
//                   {option.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       );
//     });
//   };

//   return (
//     <div className="sticky top-0 bg-white dark:bg-gray-800 shadow-lg z-10 mt-1">
//       <div className="container mx-auto">
//         {isCategoryView ? (
//           <div className="flex items-center justify-center gap-4 p-4">
//             {categories.map((category) => (
//               <button
//                 key={category.value}
//                 onClick={() => handleCategoryClick(category.value)}
//                 className={cn(
//                   "px-6 py-2 rounded-full text-sm font-normal transition-all border",
//                   "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 text-gray-600 border-gray-300"
//                 )}
//               >
//                 {category.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <div className="px-4 py-3 relative">
//             <div className="flex items-center gap-4">
//               <div className="flex-shrink-0">
//                 <Select
//                   value={activeCategory}
//                   onValueChange={(value) =>
//                     onCategoryChange(value as SearchCategory)
//                   }
//                 >
//                   <SelectTrigger className="w-[140px] bg-blue-600 text-white border-blue-600 rounded-full">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {categories.map((category) => (
//                       <SelectItem key={category.value} value={category.value}>
//                         {category.label}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="bg-gray-300 dark:bg-gray-600 w-px h-8 self-center" />
//               <div className="flex-grow overflow-hidden">
//                 <div
//                   ref={scrollContainerRef}
//                   className="flex gap-4 overflow-x-auto scrollbar-hide py-1"
//                 >
//                   {renderFilterSelects()}
//                 </div>
//               </div>
//               <div className="flex-shrink-0 flex gap-2">
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => handleScroll("left")}
//                   className="rounded-full"
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => handleScroll("right")}
//                   className="rounded-full"
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SearchCategory } from "@/types/search";

type FilterOption = { value: string; label: string };
type ApiFilters = { [key: string]: FilterOption[] | undefined };

const FILTER_LABELS: Record<string, string> = {
  location: "Location",
  totalFees: "Total Fees",
  courseLevel: "Course Level",
  examAccepted: "Exam Accepted",
  studyMode: "Mode of Study", // <-- API key in your payload
};

interface SearchHeaderProps {
  onCategoryChange: (category: SearchCategory) => void;
  activeCategory: SearchCategory;
  filters: ApiFilters | null;
  selectedFilters: Record<string, string>;
  onFilterChange: (filterKey: string, value: string) => void;
}

export function SearchHeader({
  onCategoryChange,
  activeCategory,
  filters,
  selectedFilters,
  onFilterChange,
}: SearchHeaderProps) {
  const [isCategoryView, setIsCategoryView] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCategory) setIsCategoryView(false);
  }, [activeCategory]);

  const categories: { value: SearchCategory; label: string }[] = [
    { value: "colleges", label: "Colleges" },
    { value: "courses", label: "Courses" },
    { value: "exams", label: "Exams" },
    // extend as backend adds
  ];

  const handleCategoryClick = (category: SearchCategory) => {
    onCategoryChange(category);
    setIsCategoryView(false);
  };

  const handleScroll = (dir: "left" | "right") => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: dir === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  const renderFilterSelects = () => {
    if (!filters || Object.keys(filters).length === 0) {
      return (
        <div className="text-gray-500 p-2">
          No filters available for this search.
        </div>
      );
    }

    return Object.entries(filters).map(([key, options]) => {
      if (!options || options.length === 0) return null;
      const placeholder = FILTER_LABELS[key] || key;
      return (
        <div key={key} className="flex-shrink-0">
          <Select
            value={selectedFilters[key] || ""}
            onValueChange={(value) =>
              onFilterChange(key, value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[160px] rounded-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All {placeholder}</SelectItem>
              {options.map((opt) => (
                <SelectItem key={`${key}-${opt.value}`} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );
    });
  };

  return (
    <div className="sticky top-0 bg-white dark:bg-gray-800 shadow-lg z-10 mt-1">
      <div className="container mx-auto">
        {isCategoryView ? (
          <div className="flex items-center justify-center gap-4 p-4">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => handleCategoryClick(c.value)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-normal transition-all border",
                  "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 text-gray-600 border-gray-300"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="px-4 py-3 relative">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                <Select
                  value={activeCategory}
                  onValueChange={(value) =>
                    onCategoryChange(value as SearchCategory)
                  }
                >
                  <SelectTrigger className="w-[140px] bg-blue-600 text-white border-blue-600 rounded-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-gray-300 dark:bg-gray-600 w-px h-8 self-center" />

              <div className="flex-grow overflow-hidden">
                <div
                  ref={scrollContainerRef}
                  className="flex gap-4 overflow-x-auto scrollbar-hide py-1"
                >
                  {renderFilterSelects()}
                </div>
              </div>

              <div className="flex-shrink-0 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleScroll("left")}
                  className="rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleScroll("right")}
                  className="rounded-full"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
