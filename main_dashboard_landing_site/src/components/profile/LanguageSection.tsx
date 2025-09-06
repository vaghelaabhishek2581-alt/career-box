import React, { useEffect, useState } from "react";
import { Languages, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EditLanguagesDialog } from "@/components/profile/dialogs/EditLanguages";
import { Language, LanguageSectionProps } from "@/types/user";
import { useAppSelector } from "@/store/store";

export const LanguageSection = () => {
  const user = useAppSelector((state) => state.profile.profile);

  const [languages, setLanguages] = useState<Language[]>([]);
  useEffect(() => {
    setLanguages(user?.perferLanguages);
  }, [user]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEditLanguages = () => {
    setIsEditDialogOpen(true);
  };

  return (
    <>
      <div className="cardStyle p-[15px] lg:p-[30px] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-medium text-blue-500 flex items-center gap-3">
            <Languages className="w-6 h-6 text-blue-500" />
            Languages
          </h2>
          <button
            className="text-gray-500 hover:text-blue-600 transition-colors group/edit"
            onClick={handleEditLanguages}
          >
            <Pencil className="w-5 h-5 group-hover/edit:rotate-12 transition-transform" />
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {languages?.map((lang) => (
            <div
              key={lang.name}
              className="bg-gray-50 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-purple-50 transition-colors group"
            >
              <span className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                {lang.name}
              </span>
              <Badge
                variant="secondary"
                className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-xs"
              >
                {lang.level}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      <EditLanguagesDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
    </>
  );
};
