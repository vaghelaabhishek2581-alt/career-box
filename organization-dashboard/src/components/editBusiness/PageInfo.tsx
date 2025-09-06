// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { ASSET_PATHS } from "@/config/constants";
// import ImageEditDialog from "./dialog/ImageEditDialog";
// import { BusinessPageInfo } from "@/types/business";
// import { useAppDispatch, useAppSelector } from "@/store/store";

// export default function PageInfo() {
//   const [isHoveringCover, setIsHoveringCover] = useState(false);
//   const [isHoveringProfile, setIsHoveringProfile] = useState(false);
//   const [isCoverDialogOpen, setIsCoverDialogOpen] = useState(false);
//   const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
//   const dispatch = useAppDispatch();
//   const profile = useAppSelector((state) => state.organization.profile);
//   const [pageInfo, setPageInfo] = useState<BusinessPageInfo>({
//     organizationName: "",
//     organizationCategory: "",
//     publicUrl: "",
//     tagline: "",
//     coverImage: ASSET_PATHS.images.dashboard.placeholders.profile,
//     profileImage: ASSET_PATHS.images.dashboard.placeholders.profile,
//   });

//   const handleCoverImageSave = (image: string | null) => {
//     setPageInfo((prev) => ({
//       ...prev,
//       coverImage: image || ASSET_PATHS.images.dashboard.placeholders.cover,
//     }));
//   };

//   const handleProfileImageSave = (image: string | null) => {
//     setPageInfo((prev) => ({
//       ...prev,
//       profileImage: image || ASSET_PATHS.images.dashboard.placeholders.profile,
//     }));
//   };

//   const handleInputChange = (field: keyof BusinessPageInfo, value: string) => {
//     console.log(field, value);
//     setPageInfo((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="pb-8 space-y-8">
//       {/* Header Section */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//         {/* Cover Image */}
//         <div
//           className="relative h-64 bg-gradient-to-r from-blue-50 to-indigo-50"
//           onMouseEnter={() => setIsHoveringCover(true)}
//           onMouseLeave={() => setIsHoveringCover(false)}
//         >
//           <Image
//             src={pageInfo.coverImage}
//             alt="Cover"
//             fill
//             className="object-cover transition-opacity duration-300"
//             style={{ opacity: isHoveringCover ? 0.7 : 1 }}
//           />
//           <button
//             onClick={() => setIsCoverDialogOpen(true)}
//             className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-300 ${
//               isHoveringCover ? "opacity-100" : "opacity-0"
//             }`}
//           >
//             <div className="bg-white/95 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg flex items-center gap-3">
//               <svg
//                 className="w-5 h-5 text-gray-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
//                 />
//               </svg>
//               <span className="text-sm font-medium text-gray-700">
//                 Edit Cover Image
//               </span>
//             </div>
//           </button>
//         </div>

//         {/* Profile Image and Basic Info */}
//         <div className="px-8 pb-6">
//           <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-12 sm:-mt-16">
//             {/* Profile Image */}
//             <div
//               className="relative group"
//               onMouseEnter={() => setIsHoveringProfile(true)}
//               onMouseLeave={() => setIsHoveringProfile(false)}
//             >
//               <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl border-4 border-white overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50 shadow-md">
//                 <div className="relative w-full h-full">
//                   <Image
//                     src={pageInfo.profileImage}
//                     alt="Profile"
//                     fill
//                     className="object-cover transition-opacity duration-300"
//                     style={{ opacity: isHoveringProfile ? 0.7 : 1 }}
//                   />
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsProfileDialogOpen(true)}
//                 className={`absolute bottom-2 right-2 bg-white rounded-lg p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-opacity duration-300 ${
//                   isHoveringProfile ? "opacity-100" : "opacity-0"
//                 }`}
//                 aria-label="Edit profile picture"
//               >
//                 <svg
//                   className="w-5 h-5 text-gray-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
//                   />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Form Section */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//         <form className="space-y-6">
//           <div className="grid grid-cols-1 gap-6">
//             {/* Organization Name */}
//             <div>
//               <label
//                 htmlFor="organizationName"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Organization Name
//                 <span className="text-red-500 ml-1">*</span>
//               </label>
//               <div className="mt-1 relative">
//                 <input
//                   type="text"
//                   id="organizationName"
//                   className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                   placeholder="Enter your organization name"
//                   value={pageInfo.organizationName}
//                   onChange={(e) =>
//                     handleInputChange("organizationName", e.target.value)
//                   }
//                 />
//                 {pageInfo.organizationName && (
//                   <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                     <svg
//                       className="h-5 w-5 text-green-500"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                   </div>
//                 )}
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 This name will be displayed on your public profile
//               </p>
//             </div>

//             {/* Organization Category */}
//             <div>
//               <label
//                 htmlFor="organizationCategory"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Organization Category
//                 <span className="text-red-500 ml-1">*</span>
//               </label>
//               <div className="mt-1 relative">
//                 <input
//                   type="text"
//                   id="organizationCategory"
//                   className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                   placeholder="Enter your organization category"
//                   value={pageInfo.organizationCategory}
//                   onChange={(e) =>
//                     handleInputChange("organizationCategory", e.target.value)
//                   }
//                 />
//                 {pageInfo.organizationCategory && (
//                   <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                     <svg
//                       className="h-5 w-5 text-green-500"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                   </div>
//                 )}
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Choose the category that best describes your business
//               </p>
//             </div>

//             {/* Public URL */}
//             <div>
//               <label
//                 htmlFor="publicUrl"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Public URL
//                 <span className="text-red-500 ml-1">*</span>
//               </label>
//               <div className="mt-1 flex rounded-lg shadow-sm relative">
//                 <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
//                   careerbox.in/organization/
//                 </span>
//                 <input
//                   type="text"
//                   id="publicUrl"
//                   className="flex-1 block w-full rounded-none rounded-r-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                   placeholder="your-organization-name"
//                   value={pageInfo.publicUrl}
//                   onChange={(e) =>
//                     handleInputChange("publicUrl", e.target.value)
//                   }
//                 />
//                 {pageInfo.publicUrl && (
//                   <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
//                     <svg
//                       className="h-5 w-5 text-green-500"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                   </div>
//                 )}
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Choose a URL that represents your business (Do not select any
//                 welknown URL, it may be transferred to the original trademarked
//                 or registered business)
//               </p>
//             </div>

//             {/* Tagline */}
//             <div>
//               <label
//                 htmlFor="tagline"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Tagline
//               </label>
//               <div className="mt-1 relative">
//                 <textarea
//                   id="tagline"
//                   rows={3}
//                   maxLength={144}
//                   className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                   placeholder="Enter a compelling tagline that describes your organization"
//                   value={pageInfo.tagline}
//                   onChange={(e) => handleInputChange("tagline", e.target.value)}
//                 />
//                 <div className="absolute bottom-3 right-3">
//                   <span
//                     className={`text-xs ${
//                       pageInfo.tagline.length >= 144
//                         ? "text-red-500"
//                         : "text-gray-500"
//                     }`}
//                   >
//                     {pageInfo.tagline.length}/144
//                   </span>
//                 </div>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Keep it short and memorable (Recommanded 60-144 maximum
//                 characters)
//               </p>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex items-center justify-end gap-4 pt-4">
//             <button
//               type="button"
//               className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
//             >
//               Save Changes
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* Image Edit Dialogs */}
//       <ImageEditDialog
//         isOpen={isCoverDialogOpen}
//         onClose={() => setIsCoverDialogOpen(false)}
//         onSave={handleCoverImageSave}
//         aspectRatio={16 / 9}
//         title="Edit Cover Image"
//         minWidth={1200}
//         minHeight={400}
//       />

//       <ImageEditDialog
//         isOpen={isProfileDialogOpen}
//         onClose={() => setIsProfileDialogOpen(false)}
//         onSave={handleProfileImageSave}
//         aspectRatio={1}
//         title="Edit Profile Image"
//         minWidth={300}
//         minHeight={300}
//       />
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ASSET_PATHS } from "@/config/constants";
import ImageEditDialog from "./dialog/ImageEditDialog";
import { BusinessPageInfo } from "@/types/business";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  updateProfileInfo,
  uploadCoverImage,
  uploadProfileImage,
} from "@/store/slices/organizationSlice";

export default function PageInfo() {
  const [isHoveringCover, setIsHoveringCover] = useState(false);
  const [isHoveringProfile, setIsHoveringProfile] = useState(false);
  const [isCoverDialogOpen, setIsCoverDialogOpen] = useState(false);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const dispatch = useAppDispatch();
  const profile = useAppSelector(
    (state) => state?.organization?.profile?.profileInfo
  );
  const coverImage = useAppSelector(
    (state) => state?.organization?.profile?.coverImage
  );
  const profileImage = useAppSelector(
    (state) => state?.organization?.profile?.profileImage
  );
  // Hydrate pageInfo with Redux state or default values
  const [pageInfo, setPageInfo] = useState<BusinessPageInfo>({
    organizationName: profile?.organizationName || "",
    organizationCategory: profile?.organizationCategory || "",
    publicUrl: profile?.publicUrl || "",
    tagline: profile?.tagline || "",
    coverImage: ASSET_PATHS.images.dashboard.placeholders.profile,
    profileImage: ASSET_PATHS.images.dashboard.placeholders.profile,
  });

  // Effect to hydrate pageInfo with Redux state on mount
  useEffect(() => {
    if (profile) {
      setPageInfo({
        organizationName: profile.organizationName || "",
        organizationCategory: profile.organizationCategory || "",
        publicUrl: profile.publicUrl || "",
        tagline: profile.tagline || "",
        coverImage: coverImage
          ? coverImage
          : ASSET_PATHS.images.dashboard.placeholders.profile,
        profileImage: profileImage
          ? profileImage
          : ASSET_PATHS.images.dashboard.placeholders.profile,
      });
    }
  }, [profile, coverImage, profileImage]);

  const handleCoverImageSave = (file: File) => {
    dispatch(uploadCoverImage(file));
  };

  const handleProfileImageSave = (file: File) => {
    dispatch(uploadProfileImage(file));
  };

  const handleInputChange = (field: keyof BusinessPageInfo, value: string) => {
    setPageInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    const { organizationName, organizationCategory, publicUrl, tagline } =
      pageInfo;
    e.preventDefault(); // Prevent default form submission
    // Dispatch an action to save the pageInfo or perform the necessary logic
    dispatch(
      updateProfileInfo({
        organizationName,
        organizationCategory,
        publicUrl,
        tagline,
      })
    );
  };
  return (
    <div className="pb-8 space-y-8">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Cover Image */}
        <div
          className="relative h-64 bg-gradient-to-r from-blue-50 to-indigo-50"
          onMouseEnter={() => setIsHoveringCover(true)}
          onMouseLeave={() => setIsHoveringCover(false)}
        >
          <Image
            src={
              pageInfo?.coverImage ||
              ASSET_PATHS.images.dashboard.placeholders.profile
            }
            alt="Cover"
            fill
            className="object-cover transition-opacity duration-300"
            style={{ opacity: isHoveringCover ? 0.7 : 1 }}
          />
          <button
            onClick={() => setIsCoverDialogOpen(true)}
            className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-300 ${
              isHoveringCover ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="bg-white/95 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg flex items-center gap-3">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                Edit Cover Image
              </span>
            </div>
          </button>
        </div>

        {/* Profile Image and Basic Info */}
        <div className="px-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-12 sm:-mt-16">
            {/* Profile Image */}
            <div
              className="relative group"
              onMouseEnter={() => setIsHoveringProfile(true)}
              onMouseLeave={() => setIsHoveringProfile(false)}
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl border-4 border-white overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50 shadow-md">
                <div className="relative w-full h-full">
                  <Image
                    src={pageInfo.profileImage}
                    alt="Profile"
                    fill
                    className="object-cover transition-opacity duration-300"
                    style={{ opacity: isHoveringProfile ? 0.7 : 1 }}
                  />
                </div>
              </div>
              <button
                onClick={() => setIsProfileDialogOpen(true)}
                className={`absolute bottom-2 right-2 bg-white rounded-lg p-2 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-opacity duration-300 ${
                  isHoveringProfile ? "opacity-100" : "opacity-0"
                }`}
                aria-label="Edit profile picture"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {/* Organization Name */}
            <div>
              <label
                htmlFor="organizationName"
                className="block text-sm font-medium text-gray-700"
              >
                Organization Name
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="mt-1 relative">
                <input
                  type="text"
                  id="organizationName"
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                  placeholder="Enter your organization name"
                  value={pageInfo.organizationName}
                  onChange={(e) =>
                    handleInputChange("organizationName", e.target.value)
                  }
                />
                {pageInfo.organizationName && (
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg
                      className="h-5 w-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <p className="mt-1 text-xs text-gray-500">
                This name will be displayed on your public profile
              </p>
            </div>

            {/* Organization Category */}
            <div>
              <label
                htmlFor="organizationCategory"
                className="block text-sm font-medium text-gray-700"
              >
                Organization Category
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="mt-1 relative">
                <input
                  type="text"
                  id="organizationCategory"
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                  placeholder="Enter your organization category"
                  value={pageInfo.organizationCategory}
                  onChange={(e) =>
                    handleInputChange("organizationCategory", e.target.value)
                  }
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Choose the category that best describes your business
              </p>
            </div>

            {/* Public URL */}
            <div>
              <label
                htmlFor="publicUrl"
                className="block text-sm font-medium text-gray-700"
              >
                Public URL
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="mt-1 flex rounded-lg shadow-sm relative">
                <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  careerbox.in/organization/
                </span>
                <input
                  type="text"
                  id="publicUrl"
                  className="flex-1 block w-full rounded-none rounded-r-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                  placeholder="your-organization-name"
                  value={pageInfo.publicUrl}
                  onChange={(e) =>
                    handleInputChange("publicUrl", e.target.value)
                  }
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Choose a URL that represents your business (Do not select any
                well-known URL, it may be transferred to the original
                trademarked or registered business)
              </p>
            </div>

            {/* Tagline */}
            <div>
              <label
                htmlFor="tagline"
                className="block text-sm font-medium text-gray-700"
              >
                Tagline
              </label>
              <div className="mt-1 relative">
                <textarea
                  id="tagline"
                  rows={3}
                  maxLength={144}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                  placeholder="Enter a compelling tagline that describes your organization"
                  value={pageInfo.tagline}
                  onChange={(e) => handleInputChange("tagline", e.target.value)}
                />
                <div className="absolute bottom-3 right-3">
                  <span
                    className={`text-xs ${
                      pageInfo.tagline.length >= 144
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    {pageInfo.tagline.length}/144
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Keep it short and memorable (Recommended 60-144 maximum
                characters)
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="button"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Image Edit Dialogs */}
      <ImageEditDialog
        isOpen={isCoverDialogOpen}
        onClose={() => setIsCoverDialogOpen(false)}
        onSave={handleCoverImageSave}
        aspectRatio={16 / 9}
        title="Edit Cover Image"
        minWidth={1200}
        minHeight={400}
      />

      <ImageEditDialog
        isOpen={isProfileDialogOpen}
        onClose={() => setIsProfileDialogOpen(false)}
        onSave={handleProfileImageSave}
        aspectRatio={1}
        title="Edit Profile Image"
        minWidth={300}
        minHeight={300}
      />
    </div>
  );
}
