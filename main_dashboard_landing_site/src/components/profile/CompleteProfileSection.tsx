import React, { useState } from "react";
import { Users, Briefcase, GraduationCap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditSkillsDialog } from "@/components/profile/dialogs/EditSkills";
import { AddExperienceDialog } from "@/components/profile/dialogs/AddExperienceDialog";
import { AddEducationDialog } from "@/components/profile/dialogs/AddEducationDialog";
import { Education, Experience, Position } from "@/types/user";
import { CompleteProfileSectionProps } from "@/types/user";

export const CompleteProfileSection: React.FC<
  CompleteProfileSectionProps
> = () => {
  const completionPercentage = 65; // Hardcoded from the old design
  const [showAddSkillsDialog, setShowAddSkillsDialog] = useState(false);
  const [showAddWorkExperienceDialog, setShowAddWorkExperienceDialog] =
    useState(false);
  const [showAddEducationDialog, setShowAddEducationDialog] = useState(false);
  const [educations, setEducations] = useState<Education[]>([]);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(
    null
  );
  const handleAddEducation = (newEducation: Education) => {
    const educationWithId = { ...newEducation, id: Date.now().toString() };
    setEducations([...educations, educationWithId]);
    setShowAddEducationDialog(false);
  };

  const handleEditEducation = (updatedEducation: Education) => {
    setEducations(
      educations.map((edu) =>
        edu._id === selectedEducation?._id
          ? { ...updatedEducation, id: edu._id }
          : edu
      )
    );
    setShowAddEducationDialog(false);
    setSelectedEducation(null);
  };
  function handleAddWorkExperience(experience: Experience | Position): void {
    throw new Error("Function not implemented.");
  }

  return (
    <div className="cardStyle p-[15px] lg:p-[20px] space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium text-blue-500">
          Complete your profile
        </h2>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`bg-blue-600 h-2 rounded-full w-[${completionPercentage}%]`}
        />
      </div>
      <p className="text-sm text-gray-600">
        Your profile is {completionPercentage}% complete
      </p>
      <ul className="space-y-3">
        {[
          { icon: Users, text: "Add your skills" },
          { icon: Briefcase, text: "Add work experience" },
          { icon: GraduationCap, text: "Add education details" },
        ].map((item, index) => (
          <li key={index}>
            <Button
              variant="ghost"
              className="w-full justify-between text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors group"
              onClick={() => {
                if (item.text === "Add your skills") {
                  setShowAddSkillsDialog(true);
                } else if (item.text === "Add work experience") {
                  setShowAddWorkExperienceDialog(true);
                } else if (item.text === "Add education details") {
                  setShowAddEducationDialog(true);
                }
              }}
            >
              <span className="flex items-center gap-2">
                <item.icon className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
                {item.text}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </Button>
          </li>
        ))}
      </ul>
      {showAddSkillsDialog && (
        <EditSkillsDialog
          open={showAddSkillsDialog}
          onOpenChange={setShowAddSkillsDialog}
        />
      )}
      {showAddWorkExperienceDialog && (
        <AddExperienceDialog
          open={showAddWorkExperienceDialog}
          onOpenChange={setShowAddWorkExperienceDialog}
          onSave={handleAddWorkExperience}
        />
      )}
      {showAddEducationDialog && (
        <AddEducationDialog
          title="Add Education Detail"
          open={showAddEducationDialog}
          onOpenChange={setShowAddEducationDialog}
        />
      )}
    </div>
  );
};
