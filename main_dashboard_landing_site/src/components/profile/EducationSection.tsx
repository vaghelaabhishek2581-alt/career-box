"use client";

import React, { useState, useMemo, useEffect } from "react";
import { GraduationCap, Pencil, Trash2, Plus } from "lucide-react";
import { AddEducationDialog } from "@/components/profile/dialogs/AddEducationDialog";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Education, EducationSectionProps } from "@/types/user";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  addEducationDetail,
  deleteEducationDetail,
  updateEducationDetail,
} from "@/store/slices/profileSlice";

export const EducationSection: React.FC<EducationSectionProps> = () => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(
    null
  );
  const educations = useAppSelector(
    (state) => state.profile?.profile?.professionalDetails?.educationDetails
  );
  const dispatch = useAppDispatch();
  const sortedEducations = useMemo(() => {
    if (educations) {
      return [...educations].sort((a, b) => {
        const parseYear = (year: string | number | undefined | null) => {
          if (!year) return 0; // Treat undefined/null as 0 or the oldest
          if (year === "Present") return new Date().getFullYear();
          return parseInt(year.toString()) || 0; // Fallback if parsing fails
        };

        return parseYear(b.passingYear) - parseYear(a.passingYear);
      });
    }
  }, [educations]);

  const handleDeleteEducation = () => {
    if (!selectedEducation) return;
    dispatch(
      deleteEducationDetail({
        educationId: selectedEducation._id,
      })
    );
    setIsDeleteDialogOpen(false);
    setSelectedEducation(null);
  };

  return (
    <>
      <div className="cardStyle p-[15px] lg:p-[30px]">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-medium text-blue-500 flex items-center gap-2">
            <GraduationCap className="w-6 h-6" />
            Education
          </h2>
          <Button variant="ghost" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        <AnimatePresence>
          {sortedEducations?.length === 0 ? (
            <motion.div className="text-center py-10 text-gray-500">
              <GraduationCap className="w-10 h-10 mx-auto mb-2" />
              No education added yet
            </motion.div>
          ) : (
            sortedEducations?.map((edu, index) => (
              <motion.div
                key={`${edu._id}${index}`}
                className="p-4 rounded-xl bg-gray-50 mb-4 flex justify-between items-start group hover:bg-gray-100"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {edu.courseName}
                  </h3>
                  <p className="text-sm text-gray-600">{edu.institution}</p>
                  <p className="text-xs text-gray-500">
                    {edu.examBoard} • {edu.passingYear}
                  </p>
                  {edu.grade && (
                    <p className="text-xs text-gray-500">Grade: {edu.grade}</p>
                  )}
                </div>

                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setSelectedEducation(edu);
                      setIsEditDialogOpen(true);
                    }}
                  >
                    <Pencil className="w-4 h-4 text-blue-500" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setSelectedEducation(edu);
                      setIsDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Dialogs */}
      <AddEducationDialog
        title="Add Education Details"
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />

      {selectedEducation && isEditDialogOpen && (
        <AddEducationDialog
          title="Edit Education Details"
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          initialData={{
            ...selectedEducation,
            isCurrently: selectedEducation.passingYear === "Present",
          }}
        />
      )}

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="rounded-xl">
          <AlertDialogTitle>Delete Education</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-semibold">
              {selectedEducation?.courseName}
            </span>{" "}
            from{" "}
            <span className="font-semibold">
              {selectedEducation?.institution}
            </span>
            ? This action is irreversible.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={handleDeleteEducation}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
