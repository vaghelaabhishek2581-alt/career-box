import React, { useEffect, useState } from "react";
import { Briefcase, Phone, Plus, FileText, Tags, Globe } from "lucide-react";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BasicProfileDetails,
  ContactDetails,
  IndustryDetails,
} from "@/components/profile/infodetails";
import { EditSkillsDialog } from "./EditSkills";
import { EditLanguagesDialog } from "./EditLanguages";
import { Button } from "@/components/ui/button";
import { EditProfileDialogProps } from "@/types/user";
import { useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";

export function EditProfileDialog({
  open,
  onOpenChange,
}: EditProfileDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const { profile } = useAppSelector(selectUser);

  const [formData, setFormData] = useState();
  const [user, setUser] = useState();
  useEffect(() => {
    if (profile?.profileInformation?.basicProfile) {
      setFormData(profile?.profileInformation?.basicProfile);
      setUser(profile?.profileInformation?.basicProfile);
    }
  }, [profile]);

  // Skills Dialog State
  const [isSkillsDialogOpen, setIsSkillsDialogOpen] = useState(false);
  const [isLanguagesDialogOpen, setIsLanguagesDialogOpen] = useState(false);

  // Update form data helper
  const updateFormData = (
    newData: Partial<NonNullable<EditProfileDialogProps["user"]>>
  ) => {
    // setFormData((prev) => ({
    //   ...prev,
    //   ...newData,
    // }));
  };

  return (
    <>
      <DialogWrapper
        open={open}
        onOpenChange={onOpenChange}
        title="Edit Profile"
        description="Update your professional profile"
        variant="default"
        className="rounded-3xl overflow-hidden max-w-4xl w-full"
      >
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-14 bg-gray-100 dark:bg-gray-800 p-1 rounded-full shadow-sm mb-6">
            <TabsTrigger
              value="basic"
              className="
                rounded-full 
                data-[state=active]:bg-white 
                data-[state=active]:text-primary 
                data-[state=active]:shadow-md 
                transition-all 
                duration-300 
                ease-in-out
                flex 
                items-center 
                justify-center 
                gap-3
                text-gray-500 
                dark:text-gray-400
                dark:data-[state=active]:bg-gray-700
                dark:data-[state=active]:text-white
                font-medium
              "
            >
              <FileText className="w-5 h-5 opacity-70 group-data-[state=active]:opacity-100" />
              Basic Info
            </TabsTrigger>
            <TabsTrigger
              value="contact"
              className="
                rounded-full 
                data-[state=active]:bg-white 
                data-[state=active]:text-primary 
                data-[state=active]:shadow-md 
                transition-all 
                duration-300 
                ease-in-out
                flex 
                items-center 
                justify-center 
                gap-3
                text-gray-500 
                dark:text-gray-400
                dark:data-[state=active]:bg-gray-700
                dark:data-[state=active]:text-white
                font-medium
              "
            >
              <Phone className="w-5 h-5 opacity-70 group-data-[state=active]:opacity-100" />
              Contact
            </TabsTrigger>
            {/* <TabsTrigger
              value="industry"
              className="
                rounded-full 
                data-[state=active]:bg-white 
                data-[state=active]:text-primary 
                data-[state=active]:shadow-md 
                transition-all 
                duration-300 
                ease-in-out
                flex 
                items-center 
                justify-center 
                gap-3
                text-gray-500 
                dark:text-gray-400
                dark:data-[state=active]:bg-gray-700
                dark:data-[state=active]:text-white
                font-medium
              "
            >
              <Briefcase className="w-5 h-5 opacity-70 group-data-[state=active]:opacity-100" />
              Industry
            </TabsTrigger> */}
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <BasicProfileDetails
              setIsSkillsDialogOpen={setIsSkillsDialogOpen}
              setIsLanguagesDialogOpen={setIsLanguagesDialogOpen}
            />
          </TabsContent>

          <TabsContent value="contact" className="space-y-6">
            <ContactDetails />
          </TabsContent>

          {/* <TabsContent value="industry" className="space-y-6">
            <IndustryDetails
              initialData={{
                currentPosition: user.currentPosition,
                industry: user.industry,
                interests: user.interests?.map((interest) => ({
                  value: interest,
                })),
                showOnProfile: true,
              }}
              onSave={(industryData) => {
                updateFormData({
                  currentPosition: industryData.currentPosition,
                  industry: industryData.industry,
                  interests: industryData.interests?.map((item) => item.value),
                });
              }}
            />
          </TabsContent> */}
        </Tabs>
      </DialogWrapper>

      {/* Skills Dialog */}
      <EditSkillsDialog
        open={isSkillsDialogOpen}
        onOpenChange={setIsSkillsDialogOpen}
      />

      {/* Languages Dialog */}
      <EditLanguagesDialog
        open={isLanguagesDialogOpen}
        onOpenChange={setIsLanguagesDialogOpen}
      />
    </>
  );
}
