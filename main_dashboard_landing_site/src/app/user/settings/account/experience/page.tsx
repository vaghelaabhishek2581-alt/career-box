"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Pencil, Trash2, Plus, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { AddExperienceDialog } from "@/components/profile/dialogs/AddExperienceDialog";

interface Experience {
  _id: string;
  company: string;
  duration: string;
  logo: string;
  positions: {
    id: string;
    title: string;
    type: string;
    duration: string;
    location: string;
    locationType: string;
    description?: string;
    skills?: string[];
  }[];
}

export default function ExperiencePage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  // const [experiences, setExperiences] = useState<Experience[]>([
  //   {
  //     id: "1",
  //     company: "Kiwi Cloud",
  //     duration: "6 yrs 3 mos",
  //     logo: "",
  //     positions: [
  //       {
  //         id: "1",
  //         title: "Angular Developer",
  //         type: "Full-time",
  //         duration: "Feb 2020 - Present • 4 yrs 10 mos",
  //         location: "Ahmedabad, Gujarat, India",
  //         locationType: "On Site",
  //         description:
  //           "Responsible for building frontend of web application. Build a dynamic, robust, and responsive UI for application....",
  //       },
  //       {
  //         id: "2",
  //         title: "React Developer",
  //         type: "Full-time",
  //         duration: "Aug 2018 - Jan 2020",
  //         location: "Ahmedabad, Gujarat, India",
  //         locationType: "On Site",
  //       },
  //     ],
  //   },
  //   {
  //     id: "2",
  //     company: "Fumepix Design",
  //     logo: "",
  //     duration: "2 yrs 6 mos",
  //     positions: [
  //       {
  //         id: "3",
  //         title: "Sr. Front-end Developer",
  //         type: "Full-time • Remote",
  //         duration: "Jan 2016 - Jul 2018 • 2 yrs 6 mos",
  //         location: "Ahmedabad, Gujarat, India",
  //         locationType: "On Site",
  //         skills: ["JavaScript", "Web Development", "3 Skills"],
  //         description:
  //           "Responsible for building frontend of web application. Build a dynamic, robust, and responsive UI for application....",
  //       },
  //     ],
  //   },
  // ]);
  const [experiences, setExperiences] = useState<Experience[]>();
  const handleAddExperience = (newExperience: any) => {
    const experienceWithId = {
      ...newExperience,
      id: Date.now().toString(),
      duration: `${newExperience.positions[0].startDate} - ${
        newExperience.positions[0].endDate || "Present"
      }`,
    };
    if (experiences) {
      setExperiences([...experiences, experienceWithId]);
    } else {
      setExperiences([experienceWithId]);
    }
    setIsAddDialogOpen(false);
  };

  const handleEditExperience = (updatedExperience: any) => {
    if (selectedExperience && experiences) {
      const updatedExperiences = experiences.map((exp) =>
        exp._id === selectedExperience?._id
          ? {
              ...updatedExperience,
              _id: selectedExperience?._id,
              duration: `${updatedExperience.positions[0].startDate} - ${
                updatedExperience.positions[0].endDate || "Present"
              }`,
            }
          : exp
      );
      setExperiences(updatedExperiences);
      setIsEditDialogOpen(false);
      setSelectedExperience(null);
    }
  };

  const handleDeleteExperience = (_id: string) => {
    if (selectedExperience && experiences) {
      setExperiences(experiences.filter((exp) => exp._id !== _id));
      setIsDeleteDialogOpen(false);
      setSelectedExperience(null);
    }
  };

  return (
    <motion.div className="mx-auto p-[25px]">
      <div className="flex justify-between mb-[10px] item-center">
        <PageHeading
          required={true}
          req={false}
          path="/user/settings"
          title="Work Experience"
          icon={Briefcase}
          description=""
          iconColor="text-blue-700"
          mainTitleStyle="text-blue-700 text-[30px] font-medium"
          backIconStyle="text-blue-700"
        ></PageHeading>

        <Button
          variant="outline"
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
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Experience
        </Button>
      </div>
      <Card className="rounded-[16px] border border-gray-100 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="p-6 space-y-8">
          {experiences?.map((experience) => (
            <motion.div
              key={experience._id}
              className="rounded-xl bg-gray-50/50 p-4 transition-colors space-y-6 hover:bg-gray-100 dark:bg-gray-700/30 dark:hover:bg-indigo-700/50"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 overflow-hidden border-2 border-transparent bg-gray-100 transition-all rounded-[12px] group-hover:border-blue-200">
                  <img
                    src={
                      experience.logo
                        ? experience.logo
                        : "/images/avatars/no-avatar.svg"
                    }
                    alt={experience.company}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover object-center rounded-[12px]"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 dark:text-white">
                    {experience.company}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {experience.duration}
                  </p>
                </div>
                <div className="flex opacity-0 transition-opacity space-x-2 group-hover:opacity-100">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:bg-blue-50 dark:hover:bg-gray-600"
                    onClick={() => {
                      setSelectedExperience(experience);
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
                      setSelectedExperience(experience); // Set the experience to be deleted
                      setIsDeleteDialogOpen(true); // Open the delete confirmation dialog
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>

              <div className="ml-16 space-y-6">
                {experience.positions.map((position) => (
                  <div
                    key={position.id}
                    className="relative border-l-2 border-blue-100 pl-6 group/experience dark:border-gray-700"
                  >
                    <div className="absolute top-2 left-0 h-3 w-3 rounded-full bg-blue-500 -translate-x-[7px] dark:bg-blue-600" />
                    <div className="space-y-2">
                      <div className="relative flex items-start justify-between gap-4 group/experience">
                        <div>
                          <h4 className="font-medium text-gray-800 dark:text-white">
                            {position.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {position.type}
                          </p>
                          <div className="mt-1 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
                            <span>{position.duration}</span>
                            <span>{position.location}</span>
                            <Badge
                              variant="secondary"
                              className="bg-indigo-100 text-gray-600 dark:bg-indigo-700 dark:text-gray-300"
                            >
                              {position.locationType}
                            </Badge>
                          </div>
                        </div>
                        <div className="absolute top-0 right-0 flex items-center gap-2 opacity-0 group-hover/experience:opacity-100 transition-opacity duration-200">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setSelectedExperience(experience);
                              setIsEditDialogOpen(true);
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setSelectedExperience(experience);
                              setIsDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      {position.description && (
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                          {position.description}
                          <Button
                            variant="link"
                            className="ml-2 h-auto p-0 text-blue-600 dark:text-blue-400"
                          >
                            See more...
                          </Button>
                        </p>
                      )}
                      {position.skills && (
                        <div className="mt-2 flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                          {position.skills.map((skill, index) => (
                            <span key={index}>
                              {index > 0 && ", "}
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Add Experience Dialog */}
      <AddExperienceDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSave={handleAddExperience}
      />

      {/* Edit Experience Dialog */}
      {selectedExperience && (
        <AddExperienceDialog
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={handleEditExperience}
          initialData={{
            _id: selectedExperience?._id,
            company: selectedExperience.company,
            logo: selectedExperience.logo,
            positions: selectedExperience.positions.map((position) => ({
              id: position.id,
              title: position.title,
              type: position.type,
              startDate: position.duration.split(" - ")[0] || "",
              endDate: position.duration.includes("Present")
                ? ""
                : position.duration.split(" - ")[1],
              isCurrentRole: position.duration.includes("Present"),
              location: position.location,
              locationType: position.locationType,
              description: position.description,
              skills: position.skills || [],
            })),
          }}
        />
      )}

      {/* Delete Experience Alert Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="rounded-[16px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <Trash2 className="mr-2 h-6 w-6 text-red-500" />
              Delete Experience
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this experience entry? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (selectedExperience) {
                  handleDeleteExperience(selectedExperience._id); // Call the delete function with the selected experience ID
                }
              }}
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
