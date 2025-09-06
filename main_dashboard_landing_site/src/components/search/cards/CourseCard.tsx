"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Star, Clock, GraduationCap, Building2, Bookmark } from "lucide-react";
import { CourseResult } from "@/types/search";
import { useInteraction } from "@/hooks/useInteraction";
import CourseApplyDialog from "../dialog/CourseApplyDialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
interface CourseCardProps {
  course: CourseResult;
}
export function CourseCard({ course }: CourseCardProps) {
  const router = useRouter();
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const { toast } = useToast();
  const { isActive: isSaved, toggle: toggleSave } = useInteraction({
    type: "save",
    onToggle: async (newState) => {
      // TODO: Implement save functionality
    },
  });
  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking a button
    if ((e.target as HTMLElement).closest("button")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    // Only navigate if dialog is not open
    if (!isApplyDialogOpen) {
      window.location.href = `/course/${course.id}`;
    }
  };
  const handleApplySuccess = () => {
    toast({
      title: "Application Submitted!",
      description: `Your application for ${course.title} has been submitted successfully.`,
      duration: 5000,
    });
    setIsApplyDialogOpen(false);
  };
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[80px] h-[80px] flex-shrink-0">
            <img
              src={
                course.image
                  ? course.image
                  : "/images/avatars/no-university.svg"
              }
              alt={course.title}
              className="w-full h-full object-contain bg-contain"
            />
            {course.featured && (
              <Badge className="absolute top-2 right-2 bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 text-xs px-2 py-0.5 rounded-full">
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3
                  onClick={handleCardClick}
                  className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors"
                >
                  {course.title}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <Building2 className="w-4 h-4" />
                  <span>{course.college}</span>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Course Duration: {course.duration} Years </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-green-500 text-green-500 dark:fill-green-400 dark:text-green-400" />
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {course.rating}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${
                    isSaved
                      ? "text-green-600 dark:text-green-400"
                      : "text-gray-500 dark:text-gray-400"
                  } hover:text-green-600 dark:hover:text-green-400`}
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
                  Course Fee
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {course.fees}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Next Intake
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {course.nextIntake}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Average Package
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {course.averagePackage}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Eligibility
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {course.eligibility}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {course.students
                    ? `${course.students} students applied`
                    : "No applications yet"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-green-200 text-green-600 hover:bg-green-50 dark:border-green-800 dark:text-green-400 dark:hover:bg-green-900/20 transition-colors"
                  onClick={() => {
                    router.push(
                      `/organization/${course.collegeId}?tab=courses`
                    );
                  }}
                >
                  Learn More
                </Button>
                <Button
                  className="rounded-full px-5 bg-green-600 text-white hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsApplyDialogOpen(true);
                  }}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <CourseApplyDialog
        open={isApplyDialogOpen}
        onOpenChange={setIsApplyDialogOpen}
        courseTitle={course.title}
        instituteTitle={course.college}
        courseImage={course.image}
        onSave={handleApplySuccess}
      />
    </div>
  );
}
