// import React, { useState } from "react";
// import { BookOpen, Pencil, Tag, Award } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { EditProfileDialog } from "./dialogs/EditProfileDialog";
// import { AboutSectionProps } from "@/types/user";
// import { useAppSelector } from "@/store/store";
// import { selectUser } from "@/store/slices/profileSlice";

// export const AboutSection: React.FC<AboutSectionProps> = () => {
//   const { profile } = useAppSelector(selectUser);
//   const [isEditProfileDialogOpen, setIsEditProfileDialogOpen] = useState(false);
//   const about = profile?.profileInformation.basicProfile.about;
//   const interests = profile?.profileInformation.basicProfile.interests;
//   const badges = profile?.profileInformation.basicProfile.badges;
//   const user = profile?.profileInformation.basicProfile.user;
//   const handleProfileSave = (updatedProfile: any) => {
//     setIsEditProfileDialogOpen(false);
//   };

//   return (
//     <>
//       <div className="cardStyle p-[30px]">
//         {/* About Section */}
//         <div className="space-y-4">
//           <div className="flex items-center justify-between">
//             <h2 className="text-xl font-medium text-blue-500 flex items-center gap-3">
//               <BookOpen className="w-6 h-6 text-blue-500" />
//               About
//             </h2>
//             <button
//               className="text-gray-500 hover:text-blue-600 transition-colors group/edit"
//               onClick={() => setIsEditProfileDialogOpen(true)}
//             >
//               <Pencil className="w-5 h-5 group-hover/edit:rotate-12 transition-transform" />
//             </button>
//           </div>
//           <p className="text-gray-600 leading-relaxed">
//             {about ||
//               "No description available. Click edit to add about section."}
//           </p>
//         </div>

//         {/* Interests Section */}
//         {interests?.length > 0 && (
//           <div className="space-y-4 border-t border-gray-100 pt-4">
//             <div className="flex items-center gap-3">
//               <Tag className="w-5 h-5 text-blue-500" />
//               <h3 className="text-lg font-normal text-blue-500">Interests</h3>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {interests?.map((interest: { value: string }) => (
//                 <Badge
//                   key={interest.value}
//                   variant="secondary"
//                   className="bg-green-50 text-green-700 hover:bg-green-100 px-3 py-1 rounded-full"
//                 >
//                   {interest.value}
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Professional Badges Section */}
//         {badges?.length > 0 && (
//           <div className="space-y-4 border-t border-gray-100 pt-4">
//             <div className="flex items-center gap-3">
//               <Award className="w-5 h-5 text-blue-500" />
//               <h3 className="text-lg font-normal text-blue-500">
//                 Professional Badges
//               </h3>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {badges?.map((badge: { value: string }) => (
//                 <Badge
//                   key={badge.value}
//                   variant="secondary"
//                   className="bg-purple-50 text-purple-700 hover:bg-purple-100 px-3 py-1 rounded-full"
//                 >
//                   {badge.value}
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <EditProfileDialog
//         open={isEditProfileDialogOpen}
//         onOpenChange={setIsEditProfileDialogOpen}
//         user={{
//           name: user?.name || "",
//           email: user?.email || "",
//           phone: user?.phone || "",
//           location: user?.location || "",
//           designation: user?.designation || "",
//           about: about,
//           interests: interests,
//           badges: badges,
//         }}
//         onSave={handleProfileSave}
//       />
//     </>
//   );
// };
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { BookOpen, Pencil, Tag, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EditProfileDialog } from "./dialogs/EditProfileDialog";
import { AboutSectionProps } from "@/types/user";
import { useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";

export const AboutSection: React.FC<AboutSectionProps> = () => {
  const { profile } = useAppSelector(selectUser);
  const [isEditOpen, setEditOpen] = useState(false);
  const about = profile?.profileInformation?.basicProfile?.about;
  const interests = profile?.profileInformation?.basicProfile?.interests;
  const professionalBadges =
    profile?.profileInformation?.basicProfile?.professionalBadges;

  const handleOpenChange = useCallback((open: boolean) => {
    setEditOpen(open);
  }, []);

  return (
    <>
      <div className="cardStyle p-[15px] lg:p-[30px] space-y-6">
        {/* About */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium text-blue-500 flex items-center gap-3">
              <BookOpen className="w-6 h-6" />
              About
            </h2>
            <button
              className="text-gray-500 hover:text-blue-600 transition-colors group/edit"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="w-5 h-5 group-hover/edit:rotate-12 transition-transform" />
            </button>
          </div>
          <p className="text-gray-600 leading-relaxed">
            {about ||
              "No description available. Click edit to add about section."}
          </p>
        </section>

        {/* Interests */}
        {interests?.length > 0 && (
          <section className="space-y-4 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-3">
              <Tag className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-normal text-blue-500">Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest: { value: string }) => (
                <Badge
                  key={interest.value}
                  variant="secondary"
                  className="bg-green-50 text-green-700 hover:bg-green-100 px-3 py-1 rounded-full"
                >
                  {interest.value}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {/* Professional Badges */}
        {professionalBadges?.length > 0 && (
          <section className="space-y-4 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-normal text-blue-500">
                Professional Badges
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {professionalBadges.map((badge: { value: string }) => (
                <Badge
                  key={badge.value}
                  variant="secondary"
                  className="bg-purple-50 text-purple-700 hover:bg-purple-100 px-3 py-1 rounded-full"
                >
                  {badge.value}
                </Badge>
              ))}
            </div>
          </section>
        )}
      </div>

      <EditProfileDialog open={isEditOpen} onOpenChange={handleOpenChange} />
    </>
  );
};
