"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Pencil,
  Trash2,
  Plus,
  Briefcase,
  Clock,
  MapPin,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AddExperienceDialog } from "@/components/profile/dialogs/AddExperienceDialog";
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
import { ExperienceSectionProps, Experience, Position } from "@/types/user";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  deleteWorkExperiencePosition,
  selectUser,
  updateWorkExperiencePosition,
} from "@/store/slices/profileSlice";
export const ExperienceSection = () => {
  const dispatch = useAppDispatch();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(
    null
  );
  const [expandedDescriptions, setExpandedDescriptions] = useState<
    Record<string, boolean>
  >({});
  const workExperiences =
    useAppSelector(selectUser)?.profile?.professionalDetails?.workExperiences;
  const [sortedExperiences, setSortedExperiences] =
    useState<Experience[]>(workExperiences);

  useEffect(() => {
    // Move the sorting logic to useEffect to ensure it only runs on the client
    if (workExperiences) {
      const sorted = [...workExperiences].sort((a, b) => {
        const aLatestEnd = Math.max(
          ...((a.positions || []).map((p: Position) => {
            const endDate = p.isCurrentRole
              ? new Date()
              : new Date(p.endDate || "");
            return endDate.getTime();
          }) || [0])
        );
        const bLatestEnd = Math.max(
          ...((b.positions || []).map((p: Position) => {
            const endDate = p.isCurrentRole
              ? new Date()
              : new Date(p.endDate || "");
            return endDate.getTime();
          }) || [0])
        );

        if (aLatestEnd !== bLatestEnd) {
          return bLatestEnd - aLatestEnd; // Most recent end date first
        }

        const aEarliestStart = Math.min(
          ...(a.positions || []).map((p: Position) =>
            new Date(p.startDate).getTime()
          )
        );
        const bEarliestStart = Math.min(
          ...(b.positions || []).map((p: Position) =>
            new Date(p.startDate).getTime()
          )
        );
        return bEarliestStart - aEarliestStart; // Most recent start date first
      });
      setSortedExperiences(sorted);
    }
  }, [workExperiences]);

  const handleAddExperience = (newData: Experience | Position) => {
    if (!("positions" in newData)) {
      // console.error(
      //   "Received Position type in handleAddExperience when Experience was expected"
      // );
      return;
    }

    const newExperience = newData as Experience;
    const existingCompanyIndex = workExperiences.findIndex(
      (exp: Experience) =>
        exp.company.toLowerCase() === newExperience.company.toLowerCase()
    );

    const updatedExperiences = [...workExperiences];

    if (existingCompanyIndex !== -1) {
      // If company exists, merge the positions
      const existingExperience = updatedExperiences[existingCompanyIndex];

      const updatedPositions = [
        ...(existingExperience.positions || []),
        ...(newExperience.positions || []).map((pos) => ({
          ...pos,
        })),
      ].sort((a, b) => {
        const aDate = a.isCurrentRole
          ? new Date()
          : new Date(a.endDate || a.startDate);
        const bDate = b.isCurrentRole
          ? new Date()
          : new Date(b.endDate || b.startDate);
        return bDate.getTime() - aDate.getTime();
      });

      const updatedExperience = {
        ...existingExperience,
        positions: updatedPositions,
        duration: calculateTotalDuration(updatedPositions),
      };

      updatedExperiences[existingCompanyIndex] = updatedExperience;
    } else {
      // If new company, add as new experience
      const newExperienceWithIds = {
        ...newExperience,
        positions: newExperience.positions?.map((pos) => ({
          ...pos,
        })),
      };
      updatedExperiences.push(newExperienceWithIds);
    }
    setSelectedPosition(null);
    setSelectedExperience(null);
    setIsAddDialogOpen(false);
  };

  const handleEditExperience = (updatedData: Experience | Position) => {
    if ("positions" in updatedData) {
    } else {
      // Editing a position within an experience
      const experience = workExperiences.find((exp: Experience) =>
        exp.positions?.some((pos) => pos?._id === selectedPosition?._id)
      );

      if (experience && selectedPosition) {
        const updatedExperience = {
          ...experience,
          positions: experience.positions?.map((pos: Position) =>
            pos?._id === selectedPosition?._id ? (updatedData as Position) : pos
          ),
        };
      }
    }
    setIsEditDialogOpen(false);
    setSelectedExperience(null);
    setSelectedPosition(null);
  };

  const handleDeleteExperience = () => {
    if (selectedPosition) {
      dispatch(
        deleteWorkExperiencePosition({
          experienceId: selectedExperience?._id,
          positionId: selectedPosition._id,
        })
      );
      // Deleting a position
      const experience = workExperiences.find((exp: Experience) =>
        exp.positions?.some(
          (pos: Position) => pos?._id === selectedPosition?._id
        )
      );

      if (experience) {
        const updatedPositions = experience.positions?.filter(
          (pos: Position) => pos._id !== selectedPosition?._id
        );

        if (!updatedPositions?.length) {
          // If no positions left, delete the entire experience
          // dispatch(
          if (experience?._id) {
            // onDeleteExperience?.(experience._id);
          }
        } else {
          // Update experience with remaining positions
          // onEditExperience?.({
          //   ...experience,
          //   positions: updatedPositions,
          // });
        }
      }
    } else if (selectedExperience) {
      // Deleting entire experience
      if (selectedExperience?._id) {
        // onDeleteExperience?.(selectedExperience._id);
      }
    }

    setIsDeleteDialogOpen(false);
    setSelectedExperience(null);
    setSelectedPosition(null);
  };

  const toggleDescription = (positionId: string) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [positionId]: !prev[positionId],
    }));
  };

  const handleEditPositionClick = (
    experience: Experience,
    position: Position
  ) => {
    setSelectedExperience(experience);
    setSelectedPosition(position);
    setIsEditDialogOpen(true);
  };

  const dialogInitialData = useMemo(() => {
    if (selectedPosition) {
      return selectedPosition;
    } else if (selectedExperience) {
      return selectedExperience;
    }
    return undefined;
  }, [selectedExperience, selectedPosition]);
  const formatDate = (dateString: string): string => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString("default", { month: "short", year: "numeric" });
  };

  const calculateDuration = (startDate: Date, endDate: Date) => {
    const totalMonths =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years === 0) {
      return `${months} ${months === 1 ? "mo" : "mos"}`;
    }

    return `${years} ${years === 1 ? "Yr" : "Yrs"}${
      months > 0 ? ` ${months} ${months === 1 ? "mo" : "mos"}` : ""
    }`;
  };

  const calculateTotalDuration = (positions: Position[]) => {
    if (!positions || positions.length === 0) return "N/A";

    const validDates = positions.flatMap((pos) => {
      const startDate = new Date(pos.startDate);
      const endDate = pos.isCurrentRole
        ? new Date()
        : new Date(pos.endDate || "");

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return [];
      }

      return [{ startDate, endDate }];
    });

    if (validDates.length === 0) return "N/A";

    const earliestDate = new Date(
      Math.min(...validDates.map((d) => d.startDate.getTime()))
    );
    const latestDate = new Date(
      Math.max(...validDates.map((d) => d.endDate.getTime()))
    );

    return calculateDuration(earliestDate, latestDate);
  };

  return (
    <div className="cardStyle p-[15px] lg:p-[30px]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-blue-500 flex items-center gap-3">
          <Briefcase className="w-6 h-6 text-blue-500" />
          Work Experience
        </h2>
        <button
          className="text-gray-500 hover:text-blue-600 transition-colors group/add"
          onClick={() => {
            setSelectedExperience(null);
            setSelectedPosition(null);
            setIsAddDialogOpen(true);
          }}
        >
          <Plus className="w-5 h-5 group-hover/add:rotate-12 transition-transform" />
        </button>
      </div>

      {workExperiences?.length === 0 ? (
        <div className="p-6 lg:p-12 text-center">
          <Briefcase className="mx-auto w-16 h-16 text-blue-500 opacity-50 mb-4" />
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            No work experiences added yet
          </p>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 text-base font-medium shadow-md hover:shadow-lg transition-all"
          >
            <Plus className="mr-2 w-5 h-5" /> Add First Experience
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedExperiences?.map((experience: Experience) => (
            <motion.div
              key={
                experience._id || `exp_${experience.company}_${Math.random()}`
              }
              className="rounded-xl p-6 relative group/experience"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden">
                    <Image
                      src={"/images/avatars/no-university-ractangle.svg"}
                      alt={
                        experience?.company
                          ? experience?.company
                          : "Careerbox best Carrer app"
                      }
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-blue-500">
                      {experience.company}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {calculateTotalDuration(experience.positions || [])}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 relative pl-[17px] border-l-2 border-blue-500/20">
                {(experience.positions || []).map(
                  (position: Position, index: number) => (
                    <div
                      key={position?._id || `pos_${experience?._id}_${index}`} // or key={`${experience.id}-${position.id}`}
                      className="relative group/position"
                    >
                      <div className="absolute -left-[26px] top-[20px] w-4 h-4 bg-blue-500 rounded-full border-4 border-blue-100"></div>

                      <div className="space-y-3 bg-white p-4 rounded-xl relative">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-lg font-medium text-blue-500">
                              {position.title}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {formatDate(position.startDate)} -{" "}
                              {position.isCurrentRole
                                ? "Present"
                                : position.endDate
                                ? formatDate(position.endDate)
                                : ""}
                            </p>
                          </div>
                          <div className="flex space-x-2 opacity-0 group-hover/position:opacity-100 transition-opacity">
                            <Button
                              variant="outline"
                              size="icon"
                              className="w-8 h-8 rounded-full"
                              onClick={() =>
                                handleEditPositionClick(experience, position)
                              }
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="icon"
                              className="w-8 h-8 rounded-full"
                              onClick={() => {
                                setSelectedExperience(experience);
                                setSelectedPosition(position);
                                setIsDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span>{position.type}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Layers className="w-4 h-4 text-green-500" />
                            <span>{position.locationType}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-red-500" />
                            <span>{position.location}</span>
                          </div>
                        </div>
                        {position?.description && position._id && (
                          <div className="mt-2">
                            {expandedDescriptions[position._id]
                              ? position.description
                                  .split("\n")
                                  .map((line, index) => (
                                    <p
                                      key={index}
                                      className="text-sm text-gray-700"
                                    >
                                      {line}
                                    </p>
                                  ))
                              : position.description
                                  .split("\n")
                                  .slice(0, 2)
                                  .map((line, index) => (
                                    <p
                                      key={index}
                                      className="text-sm text-gray-700"
                                    >
                                      {line}
                                    </p>
                                  ))}
                            {position.description.split("\n").length > 2 && (
                              <button
                                onClick={() => toggleDescription(position._id!)}
                                className="ml-1 text-blue-600 hover:text-blue-800 font-medium text-sm"
                              >
                                {expandedDescriptions[position._id]
                                  ? "Read less"
                                  : "Read more"}
                              </button>
                            )}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {position.skills.map((skill, skillIndex) => (
                            <Badge
                              key={`${position._id}-${skill}-${skillIndex}`}
                              variant="secondary"
                              className="bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-tight"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AddExperienceDialog
        open={isAddDialogOpen || isEditDialogOpen}
        onOpenChange={(open) => {
          if (isAddDialogOpen) setIsAddDialogOpen(open);
          if (isEditDialogOpen) setIsEditDialogOpen(open);
          if (!open) {
            setSelectedExperience(null);
            setSelectedPosition(null);
          }
        }}
        initialData={dialogInitialData}
        onSave={(data: Experience | Position) => {
          if (isEditDialogOpen) {
            dispatch(
              updateWorkExperiencePosition({
                experienceId: selectedExperience?._id,
                positionId: data._id,
                data,
              })
            );
            setIsEditDialogOpen(false);
          } else {
            handleAddExperience(data);
            setIsAddDialogOpen(false);
          }
        }}
        mode={selectedPosition ? "position" : "experience"}
      />

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedPosition ? "Delete Position" : "Delete Experience"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedPosition
                ? `Are you sure you want to delete the position "${selectedPosition.title}" at ${selectedExperience?.company}?`
                : `Are you sure you want to delete your experience at ${selectedExperience?.company}?`}
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteExperience}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
