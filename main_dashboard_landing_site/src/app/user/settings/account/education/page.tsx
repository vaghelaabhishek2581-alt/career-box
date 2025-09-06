"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2, GraduationCap, Plus } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PageHeading } from "@/components/settings/page-heading";
import { AddEducationDialog } from "@/components/profile/dialogs/AddEducationDialog";
import { Education } from "@/types/user";
// interface Education {
//   _id: string;
//   degree: string;
//   fieldOfStudy: string;
//   institution: string;
// startDate: string;
// endDate: string;
//   logo?: string;
// }

export default function EducationPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(
    null
  );
  const [educations, setEducations] = useState<Education[]>([]);

  const handleAddEducation = (newEducation: Education) => {
    const educationWithId = { ...newEducation, id: Date.now().toString() };
    setEducations([...educations, educationWithId]);
    setIsAddDialogOpen(false);
  };

  const handleEditEducation = (updatedEducation: Education) => {
    setEducations(
      educations.map((edu) =>
        edu._id === selectedEducation?._id
          ? { ...updatedEducation, id: edu._id }
          : edu
      )
    );
    setIsEditDialogOpen(false);
    setSelectedEducation(null);
  };

  const handleDeleteEducation = () => {
    if (selectedEducation) {
      setEducations(
        educations.filter((edu) => edu._id !== selectedEducation._id)
      );
      setIsDeleteDialogOpen(false);
      setSelectedEducation(null);
    }
  };

  return (
    <motion.div className="mx-auto p-[25px]">
      <div className="flex justify-between mb-[10px] item-center">
        <PageHeading
          required={true}
          req={false}
          path="/user/settings"
          title="Education Details"
          icon={GraduationCap}
          description=""
          iconColor="text-blue-700"
          mainTitleStyle="text-blue-700 text-[30px] font-medium"
          backIconStyle="text-blue-700"
        ></PageHeading>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            text-white
            hover:from-blue-700
            hover:to-purple-700
            rounded-xl
            shadow-xl
            hover:shadow-2xl
            transition-all
            duration-300
            ease-in-out
          "
        >
          <Plus className="mr-2 h-4 w-4" /> Add Education
        </Button>
      </div>
      <Card className="rounded-[16px] border border-gray-100 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="p-6 space-y-6">
          {educations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <GraduationCap className="h-16 w-16 text-blue-500 opacity-50" />
              <p className="text-gray-500 dark:text-gray-400">
                No education details added yet
              </p>
              <Button
                onClick={() => setIsAddDialogOpen(true)}
                variant="outline"
                className="rounded-xl"
              >
                <Plus className="mr-2 h-4 w-4" /> Add First Education
              </Button>
            </div>
          ) : (
            educations.map((education) => (
              <motion.div
                key={education._id}
                className="flex items-center justify-between rounded-xl bg-gray-50/50 p-4 transition-colors group hover:bg-gray-100 dark:bg-gray-700/30 dark:hover:bg-gray-700/50"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white shadow-md">
                    <img
                      src={
                        education.logo
                          ? education.logo
                          : "/images/avatars/no-avatar.svg"
                      }
                      alt={education.institution}
                      width={48}
                      height={48}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-gray-800 dark:text-white">
                      {education.degree}
                    </h3>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      {education.fieldOfStudy}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {education.institution} • {education?.startYear} -{" "}
                      {education?.endYear === "Present"
                        ? "Present"
                        : education?.endYear}
                      {/* {education?.startYear.split("-")[0]} -{" "}
                      {education?.endYear === "Present"
                        ? "Present"
                        : education?.endYear.split("-")[0]} */}
                    </p>
                  </div>
                </div>
                <div className="flex opacity-0 transition-opacity space-x-2 group-hover:opacity-100">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:bg-blue-50 dark:hover:bg-gray-600"
                    onClick={() => {
                      setSelectedEducation(education);
                      setIsEditDialogOpen(true);
                    }}
                  >
                    <Pencil className="h-4 w-4 text-blue-500" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:bg-red-50 dark:hover:bg-gray-600"
                    onClick={() => {
                      setSelectedEducation(education);
                      setIsDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Add Education Dialog */}
      <AddEducationDialog
        title="Add Education Details"
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        // onSave={handleAddEducation}
      />

      {/* Edit Education Dialog */}
      {selectedEducation && (
        <AddEducationDialog
          title="Edit Education Details"
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          initialData={selectedEducation}
          // onSave={handleEditEducation}
        />
      )}

      {/* Delete Education Alert Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="rounded-[16px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <Trash2 className="mr-2 h-6 w-6 text-red-500" />
              Delete Education
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this education entry? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteEducation}
              className="rounded-xl bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
