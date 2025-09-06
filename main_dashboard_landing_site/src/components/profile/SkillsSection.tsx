import React, { useEffect, useState } from "react";
import { Code2, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EditSkillsDialog } from "@/components/profile/dialogs/EditSkills";
import { Skill } from "@/types/user";
import { useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";

export const SkillsSection = ({}) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { profile } = useAppSelector(selectUser);
  const skills = profile?.professionalDetails?.professionalSkills;
  const handleEditSkills = () => {
    setIsEditDialogOpen(true);
  };

  return (
    <>
      <div className="cardStyle p-[15px] lg:p-[30px] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-medium text-blue-500 flex items-center gap-3">
            <Code2 className="w-6 h-6 text-blue-500" />
            Skills
          </h2>
          <button
            className="text-gray-500 hover:text-blue-600 transition-colors group/edit"
            onClick={handleEditSkills}
          >
            <Pencil className="w-5 h-5 group-hover/edit:rotate-12 transition-transform" />
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {skills?.map((skill: { name: string; level: string }) => (
            <Badge
              key={skill.name}
              variant="outline"
              className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group"
            >
              <span className="group-hover:scale-110 transition-transform inline-block">
                {skill.name}
              </span>
              <span className="ml-2 text-xs text-blue-500">{skill.level}</span>
            </Badge>
          ))}
        </div>
      </div>

      <EditSkillsDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </>
  );
};
