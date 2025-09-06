// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { ChevronRight, Search } from "lucide-react";
// import { CollegeCard } from "./cards/CollegeCard";
// import { CourseCard } from "./cards/CourseCard";
// import { CompanyCard } from "./cards/CompanyCard";
// import { JobCard } from "./cards/JobCard";
// import { ServiceCard } from "./cards/ServiceCard";
// import { motion } from "framer-motion";

// interface InitialSearchResultsProps {
//   query: string;
//   results: {
//     filters?: any;
//     exactMatch?: any;
//     colleges?: any[];
//     courses?: any[];
//     services?: any[];
//   } | null;
//   onCategorySelect: (category: string) => void;
//   showSaved: boolean;
// }

// export function InitialSearchResults({
//   query,
//   results,
//   onCategorySelect,
//   showSaved,
// }: InitialSearchResultsProps) {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.1,
//       },
//     },
//   };

//   const filteredResults = {
//     exactMatch: showSaved
//       ? results?.exactMatch?.saved
//         ? results.exactMatch
//         : null
//       : results?.exactMatch,
//     colleges: showSaved
//       ? results?.colleges?.filter((item) => item.saved)
//       : results?.colleges,
//     courses: showSaved
//       ? results?.courses?.filter((item) => item.saved)
//       : results?.courses,
//     services: showSaved
//       ? results?.services?.filter((item) => item.saved)
//       : results?.services,
//   };

//   const renderExactMatch = () => {
//     if (!filteredResults.exactMatch) return null;

//     switch (filteredResults.exactMatch.type) {
//       case "college":
//         return <CollegeCard college={filteredResults.exactMatch} />;
//       case "course":
//         return <CourseCard course={filteredResults.exactMatch} />;
//       case "company":
//         return <CompanyCard company={filteredResults.exactMatch} />;
//       case "job":
//         return <JobCard job={filteredResults.exactMatch} />;
//       case "service":
//         return <ServiceCard service={filteredResults.exactMatch} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <motion.div
//       className="space-y-8"
//       variants={containerVariants}
//       initial="hidden"
//       animate="visible"
//     >
//       {/* Exact Match Section */}
//       {filteredResults.exactMatch && (
//         <div className="space-y-4">
//           <Card className="p-4 bg-blue-50/50 dark:bg-blue-900/10 border-0 rounded-3xl">
//             <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
//               <Search className="w-4 h-4 text-blue-600 dark:text-blue-400" />
//               {filteredResults.exactMatch.length} result found with exact
//               keyword match
//             </p>
//           </Card>
//           <motion.div variants={itemVariants}>{renderExactMatch()}</motion.div>
//         </div>
//       )}

//       {/* Related Colleges Section */}
//       {filteredResults.colleges && filteredResults.colleges.length > 0 && (
//         <motion.div variants={itemVariants} className="space-y-4">
//           <div className="flex items-center justify-between mb-6">
//             <div className="space-y-1">
//               <h3 className="text-lg font-medium text-gray-900 dark:text-white">
//                 Related Colleges
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 {filteredResults.colleges.length} colleges found
//               </p>
//             </div>
//             <Button
//               variant="ghost"
//               className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 transition-colors"
//               onClick={() => onCategorySelect("colleges")}
//             >
//               View All
//               <ChevronRight className="ml-2 h-4 w-4" />
//             </Button>
//           </div>
//           <div className="grid gap-4">
//             {filteredResults.colleges.map((college, index) => (
//               <motion.div
//                 key={college.id}
//                 variants={itemVariants}
//                 custom={index}
//               >
//                 <CollegeCard college={college} />
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       )}

//       {/* Related Courses Section */}
//       {filteredResults.courses && filteredResults.courses.length > 0 && (
//         <motion.div variants={itemVariants} className="space-y-4">
//           <div className="flex items-center justify-between mb-6">
//             <div className="space-y-1">
//               <h3 className="text-lg font-medium text-gray-900 dark:text-white">
//                 Related Courses
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 {filteredResults.courses.length} courses found
//               </p>
//             </div>
//             <Button
//               variant="ghost"
//               className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20 transition-colors"
//               onClick={() => onCategorySelect("courses")}
//             >
//               View All
//               <ChevronRight className="ml-2 h-4 w-4" />
//             </Button>
//           </div>
//           <div className="grid gap-4">
//             {filteredResults.courses.map((course, index) => (
//               <motion.div
//                 key={course.id}
//                 variants={itemVariants}
//                 custom={index}
//               >
//                 <CourseCard course={course} />
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       )}

//       {/* Related Services Section */}
//       {filteredResults.services && filteredResults.services.length > 0 && (
//         <motion.div variants={itemVariants} className="space-y-4">
//           <div className="flex items-center justify-between mb-6">
//             <div className="space-y-1">
//               <h3 className="text-lg font-medium text-gray-900 dark:text-white">
//                 Related Services
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 {filteredResults.services.length} services found
//               </p>
//             </div>
//             <Button
//               variant="ghost"
//               className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/20 transition-colors"
//               onClick={() => onCategorySelect("services")}
//             >
//               View All
//               <ChevronRight className="ml-2 h-4 w-4" />
//             </Button>
//           </div>
//           <div className="grid gap-4">
//             {filteredResults.services.map((service, index) => (
//               <motion.div
//                 key={service.id}
//                 variants={itemVariants}
//                 custom={index}
//               >
//                 <ServiceCard service={service} />
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       )}

//       {/* No Results Message */}
//       {!filteredResults.exactMatch &&
//         (!filteredResults.colleges || filteredResults.colleges.length === 0) &&
//         (!filteredResults.courses || filteredResults.courses.length === 0) &&
//         (!filteredResults.services ||
//           filteredResults.services.length === 0) && (
//           <motion.div variants={itemVariants}>
//             <Card className="cardStyle p-[20px] group text-center">
//               <div className="space-y-3">
//                 <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto" />
//                 <h3 className="text-lg font-medium text-gray-900 dark:text-white">
//                   No results found
//                 </h3>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Try adjusting your search or filters to find what you're
//                   looking for
//                 </p>
//               </div>
//             </Card>
//           </motion.div>
//         )}
//     </motion.div>
//   );
// }
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Search } from "lucide-react";
import { CollegeCard } from "./cards/CollegeCard";
import { CourseCard } from "./cards/CourseCard";
import { CompanyCard } from "./cards/CompanyCard";
import { JobCard } from "./cards/JobCard";
import { ServiceCard } from "./cards/ServiceCard";
import { motion } from "framer-motion";

interface ExactGroup {
  type: string;
  data: any[];
}

interface InitialSearchResultsProps {
  query: string;
  results: {
    filters?: any;
    exactMatch?: ExactGroup[]; // <-- groups from API
    colleges?: any[];
    courses?: any[];
    services?: any[];
  } | null;
  onCategorySelect: (category: string) => void;
  showSaved: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.1 } },
};

function renderCardByType(entity: any) {
  switch (entity.type) {
    case "college":
      return <CollegeCard college={entity} />;
    case "course":
      return <CourseCard course={entity} />;
    case "company":
      return <CompanyCard company={entity} />;
    case "job":
      return <JobCard job={entity} />;
    case "service":
      return <ServiceCard service={entity} />;
    default:
      return null;
  }
}

export function InitialSearchResults({
  results,
  onCategorySelect,
  showSaved,
}: InitialSearchResultsProps) {
  // Flatten exact groups
  const exactFlat =
    results?.exactMatch?.flatMap((g) =>
      Array.isArray(g?.data) ? g.data.map((x) => ({ ...x })) : []
    ) || [];
  const filteredExact = showSaved
    ? exactFlat.filter((x) => x.saved)
    : exactFlat;

  const colleges = showSaved
    ? (results?.colleges || []).filter((x) => x.saved)
    : results?.colleges || [];

  const courses = showSaved
    ? (results?.courses || []).filter((x) => x.saved)
    : results?.courses || [];

  const services = showSaved
    ? (results?.services || []).filter((x) => x.saved)
    : results?.services || [];
  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Exact Matches */}
      {filteredExact.length > 0 && (
        <div className="space-y-4">
          <Card className="p-4 bg-blue-50/50 dark:bg-blue-900/10 border-0 rounded-3xl">
            <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              {filteredExact.length} result{filteredExact.length > 1 ? "s" : ""}{" "}
              with exact keyword match
            </p>
          </Card>

          <div className="space-y-4">
            {filteredExact.slice(0, 5).map((entity) => (
              <motion.div
                key={`exact-${entity.type}-${entity.id}`}
                variants={itemVariants}
              >
                {renderCardByType(entity)}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Related Colleges */}
      {colleges.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Related Colleges
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {colleges.length} colleges found
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 transition-colors"
              onClick={() => onCategorySelect("colleges")}
            >
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4">
            {colleges.map((college, idx) => (
              <motion.div key={college.id} variants={itemVariants} custom={idx}>
                <CollegeCard college={college} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Related Courses */}
      {courses.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Related Courses
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {courses.length} courses found
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20 transition-colors"
              onClick={() => onCategorySelect("courses")}
            >
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4">
            {courses.map((course, idx) => (
              <motion.div key={course.id} variants={itemVariants} custom={idx}>
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Related Services */}
      {services.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Related Services
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {services.length} services found
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/20 transition-colors"
              onClick={() => onCategorySelect("services")}
            >
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4">
            {services.map((service, idx) => (
              <motion.div key={service.id} variants={itemVariants} custom={idx}>
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* No Results */}
      {filteredExact.length === 0 &&
        colleges.length === 0 &&
        courses.length === 0 &&
        services.length === 0 && (
          <motion.div variants={itemVariants}>
            <Card className="cardStyle p-[20px] group text-center">
              <div className="space-y-3">
                <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  No results found
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Try adjusting your search or filters to find what you're
                  looking for
                </p>
              </div>
            </Card>
          </motion.div>
        )}
    </motion.div>
  );
}
