// import { Card } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { motion } from "framer-motion"
// import { Filter, GraduationCap, BookOpen, Package } from "lucide-react"

// const container = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//       duration: 0.5
//     }
//   }
// }

// const item = {
//   hidden: { opacity: 0, y: 20 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       type: "spring",
//       stiffness: 100
//     }
//   }
// }

// export function SearchResultsSummary({ handleFilter }: { handleFilter: (label: string) => void }) {
//   return (
//       <Card className="cardStyle px-[20px] py-[20px] group">
//       <h2 className="text-[15px] font-medium text-gray-900 dark:text-white flex items-center gap-2 mb-5">
//         <Filter className="w-4 h-4 text-blue-600" />
//         Search Results
//       </h2>
//       <motion.div className="space-y-4" variants={container}>
//         {[
//           {
//             icon: GraduationCap,
//             label: "Colleges",
//             count: 15,
//             color: "from-blue-500/10 to-blue-500/5 dark:from-blue-400/10 dark:to-blue-400/5",
//             variants: item
//           },
//           {
//             icon: BookOpen,
//             label: "Courses",
//             count: 40,
//             color: "from-purple-500/10 to-purple-500/5 dark:from-purple-400/10 dark:to-purple-400/5",
//             variants: item
//           },
//           {
//             icon: Package,
//             label: "Companies",
//             count: 20,
//             color: "from-green-500/10 to-green-500/5 dark:from-green-400/10 dark:to-green-400/5",
//             variants: item
//           },
//           // {
//           //   icon: Briefcase,
//           //   label: "Jobs",
//           //   count: 30,
//           //   color: "from-red-500/10 to-red-500/5 dark:from-red-400/10 dark:to-red-400/5",
//           //   variants: item
//           // },
//           // {
//           //   icon: GraduationCap,
//           //   label: "Exams",
//           //   count: 12,
//           //   color: "from-yellow-500/10 to-yellow-500/5 dark:from-yellow-400/10 dark:to-yellow-400/5",
//           //   variants: item
//           // },
//           // {
//           //   icon: Users,
//           //   label: "People",
//           //   count: 25,
//           //   color: "from-teal-500/10 to-teal-500/5 dark:from-teal-400/10 dark:to-teal-400/5",
//           //   variants: item
//           // },
//           // {
//           //   icon: Calendar,
//           //   label: "Events",
//           //   count: 18,
//           //   color: "from-indigo-500/10 to-indigo-500/5 dark:from-indigo-400/10 dark:to-indigo-400/5",
//           //   variants: item
//           // },
//           // {
//           //   icon: Package,
//           //   label: "Products",
//           //   count: 22,
//           //   color: "from-pink-500/10 to-pink-500/5 dark:from-pink-400/10 dark:to-pink-400/5",
//           //   variants: item
//           // },
//           // {
//           //   icon: Package,
//           //   label: "Services",
//           //   count: 18,
//           //   color: "from-gray-500/10 to-gray-500/5 dark:from-gray-400/10 dark:to-gray-400/5",
//           //   variants: item
//           // }
//         ].map((item, i) => (
//           <motion.div
//             key={i}
//             variants={item.variants}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="group cursor-pointer"
//             onClick={() => handleFilter(item.label)}
//           >
//             <div className={`flex items-center justify-between p-3 rounded-2xl bg-gradient-to-br ${item.color} transition-colors`}>
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
//                   <item.icon className="w-4 h-4 text-blue-600" />
//                 </div>
//                 <span className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</span>
//               </div>
//               <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
//                 {item.count}
//               </Badge>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </Card>
//   )
// }
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Filter, GraduationCap, BookOpen, Package } from "lucide-react";
import { useAppSelector } from "@/store/store";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, duration: 0.5 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

type SummaryTile = {
  icon: React.ComponentType<any>;
  label: "Colleges" | "Courses" | "Companies"; // extend if needed
  color: string;
};

const TILES: SummaryTile[] = [
  {
    icon: GraduationCap,
    label: "Colleges",
    color:
      "from-blue-500/10 to-blue-500/5 dark:from-blue-400/10 dark:to-blue-400/5",
  },
  {
    icon: BookOpen,
    label: "Courses",
    color:
      "from-purple-500/10 to-purple-500/5 dark:from-purple-400/10 dark:to-purple-400/5",
  },
  {
    icon: Package,
    label: "Companies",
    color:
      "from-green-500/10 to-green-500/5 dark:from-green-400/10 dark:to-green-400/5",
  },
  // add more tiles (Jobs, Exams, People, Events, Products, Services) as backend supports them
];

const labelToApiType = (label: SummaryTile["label"] | any) => {
  // UI label -> API `type` (singular)
  switch (label) {
    case "Colleges":
      return "college";
    case "Courses":
      return "course";
    case "Companies":
      return "company";
    default:
      return label.toLowerCase().slice(0, -1); // naive plural->singular fallback
  }
};

export function SearchResultsSummary({
  handleFilter,
}: {
  handleFilter: (label: string) => void;
}) {
  const searchResult = useAppSelector((s: any) => s.search.searchResult);
  const status = useAppSelector((s: any) => s.search.status);

  // Build a quick lookup for counts by apiType
  const countsByType = (() => {
    const map = new Map<string, number>();

    const add = (type: string, n: number) => {
      map.set(type, (map.get(type) || 0) + (n || 0));
    };

    // exactMatch: [{ type, data: [...] }, ...]
    searchResult?.exactMatch?.forEach((group: any) => {
      const t = group?.type;
      const n = Array.isArray(group?.data) ? group.data.length : 0;
      if (t) add(t, n);
    });

    // relatedMatch: [{ type, data: [...] }, ...]
    searchResult?.relatedMatch?.forEach((group: any) => {
      const t = group?.type;
      const n = Array.isArray(group?.data) ? group.data.length : 0;
      if (t) add(t, n);
    });

    return map;
  })();

  const getCount = (label: SummaryTile["label"]) => {
    const apiType = labelToApiType(label);
    return countsByType.get(apiType) || 0;
  };

  return (
    <Card className="cardStyle px-[20px] py-[20px] group">
      <h2 className="text-[15px] font-medium text-gray-900 dark:text-white flex items-center gap-2 mb-5">
        <Filter className="w-4 h-4 text-blue-600" />
        {status === "loading" ? "Searching…" : "Search Results"}
      </h2>

      <motion.div
        className="space-y-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {TILES.map((tile, i) => {
          const count = getCount(tile.label);
          const Icon = tile.icon;

          return (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer"
              onClick={() => handleFilter(tile.label)}
            >
              <div
                className={`flex items-center justify-between p-3 rounded-2xl bg-gradient-to-br ${tile.color} transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {tile.label}
                  </span>
                </div>
                <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                  {count}
                </Badge>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Card>
  );
}
