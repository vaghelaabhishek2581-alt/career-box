"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Star, MapPin, Bookmark } from "lucide-react";
import { CollegeResult } from "@/types/search";
import { useInteraction } from "@/hooks/useInteraction";
import React from "react";
import { useRouter } from "next/navigation";
interface CollegeCardProps {
  college: CollegeResult;
}
export function CollegeCard({ college }: CollegeCardProps) {
  const { isActive: isFollowing, toggle: toggleFollow } = useInteraction({
    type: "follow",
    onToggle: async (newState) => {
      // TODO: Implement follow functionality
    },
  });
  const router = useRouter();
  const { isActive: isSaved, toggle: toggleSave } = useInteraction({
    type: "save",
    onToggle: async (newState) => {
      // TODO: Implement save functionality
    },
  });
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={
                college.image
                  ? college.image
                  : "/images/avatars/no-university.svg"
              }
              alt={college.name}
              className="w-full h-full object-contain bg-contain"
            />
            {college.featured && (
              <Badge className="absolute top-2 right-2 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 text-xs px-2 py-0.5 rounded-full">
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3
                  onClick={(e) => {
                    e.stopPropagation();
                    window.location.href = `/college/${college.id}/courses`;
                  }}
                  className="text-lg cursor-pointer font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                >
                  {college.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{college.location}</span>
                  {college.collegeType && (
                    <>
                      <span className="text-gray-300 dark:text-gray-600">
                        •
                      </span>
                      <span>{college.collegeType}</span>
                    </>
                  )}
                  {college.rank && (
                    <Badge className="bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 text-xs rounded-full">
                      NIRF #{college.rank}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-2.5 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-blue-500 text-blue-500 dark:fill-blue-400 dark:text-blue-400" />
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {college.rating}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${
                    isSaved
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-500 dark:text-gray-400"
                  } hover:text-blue-600 dark:hover:text-blue-400`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave().then();
                  }}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                  />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Courses Offered
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {college.coursesCount} Programs
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Total Fees
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {college.fees}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Exams Accepted
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {college.examsAccepted
                    ? college.examsAccepted.join(", ")
                    : college.rank
                    ? `Based on ${college.rank} Rank`
                    : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Average Package
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {college.averagePackage}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((j) => (
                    <img
                      key={j}
                      src={`/images/avatars/avatar${j}.png`}
                      alt="Student"
                      className="w-[30px] h-[30px] rounded-full border-2 border-white dark:border-gray-800"
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {college.followersCount}+
                  </span>{" "}
                  students following
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className={`rounded-full px-5 ${
                    isFollowing
                      ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400"
                      : "border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-900/20"
                  } transition-colors`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFollow().then();
                  }}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
                <Button
                  className="rounded-full px-5 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    router.push(`/organization/${college.publicUrl}`);
                  }}
                >
                  View Courses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
