import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  MapPin,
  Globe,
  Plus,
  Pencil,
  Menu,
  Share2,
  Twitter,
  Linkedin,
  Facebook,
  Verified,
  ArrowBigRightDashIcon,
  Globe2,
  Github,
  Building2,
  MoreHorizontal,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Import new dialog components
import { EditProfileDialog } from "./dialogs/EditProfileDialog";
import { AddProfileSectionDialog } from "./dialogs/AddProfileSectionDialog";
import { ShareProfileDialog } from "./dialogs/ShareProfileDialog";
import { ProfileImageDialog } from "./dialogs/ProfileImageDialog";
import {
  SocialLink,
  UserDetailsSectionProps,
  UserProfile,
  Website,
} from "@/types/user";
import { useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";
export const UserDetailsSection = () => {
  const { profile, otherOrganizations } = useAppSelector(selectUser);
  const user: Partial<UserProfile> = {
    name:
      profile &&
      `${profile?.profileInformation.basicProfile.firstName} ${profile.profileInformation.basicProfile.lastName}`,
    designation:
      profile && profile?.profileInformation.basicProfile.professionalHeadline,
    location:
      profile &&
      profile.profileInformation.contactDetails.locations.find(
        (loc: { showOnProfile: any }) => loc.showOnProfile
      )?.city +
        ", " +
        profile.profileInformation.contactDetails.locations.find(
          (loc: { showOnProfile: any }) => loc.showOnProfile
        )?.country,
    profilePicture:
      profile && profile?.profileImage
        ? profile?.profileImage
        : "/images/avatars/no-avatar.svg", // Not provided
    coverImage:
      profile && profile?.coverImage
        ? profile?.coverImage
        : "/images/cover.png", // Not provided
    followers: 10000,
    following: 156,
    username:
      profile && profile?.profileInformation.basicProfile.publicProfileId,
    email: profile && profile?.userId.email,
    phone:
      (profile &&
        profile?.profileInformation.contactDetails.phoneNumbers[0]?.number) ||
      "",
    avatar: "/images/user.png",
    verified: profile && profile?.userId.isVerified,
    publicProfileId:
      profile && profile?.profileInformation.basicProfile.publicProfileId,
    role: profile && profile?.userId.role,
    status: profile && profile?.userId.active ? "active" : "inactive",
    createdAt: profile && profile?.userId.createdAt,
    updatedAt: profile && profile?.userId.updatedAt,
    socialLinks: profile && {
      linkedin:
        (profile &&
          profile.profileInformation.contactDetails.socialLinks.find(
            (s: SocialLink) => s.platform === "LinkedIn" && s.showOnProfile
          )?.url) ||
        "",
      github:
        (profile &&
          profile.profileInformation.contactDetails.socialLinks.find(
            (s: SocialLink) => s.platform === "GitHub" && s.showOnProfile
          )?.url) ||
        "",
      twitter:
        (profile &&
          profile.profileInformation.contactDetails.socialLinks.find(
            (s: SocialLink) => s.platform === "Twitter" && s.showOnProfile
          )?.url) ||
        "",
      facebook: "", // Not in data
      website:
        (profile &&
          profile.profileInformation.contactDetails.websites.find(
            (w: Website) => w.showOnProfile
          )?.url) ||
        "",
    },
    customButton: profile && {
      linkText:
        (profile &&
          profile?.profileInformation.contactDetails.customButton?.linkText) ||
        "",
      linkUrl:
        (profile &&
          profile?.profileInformation.contactDetails.customButton?.linkUrl) ||
        "",
    },
  };

  const router = useRouter();

  // State for dialogs
  const [isEditProfileDialogOpen, setIsEditProfileDialogOpen] = useState(false);
  const [isShareProfileDialogOpen, setIsShareProfileDialogOpen] =
    useState(false);
  const [isAddSectionDialogOpen, setIsAddSectionDialogOpen] = useState(false);

  // New state for image dialogs
  const [isProfilePictureDialogOpen, setIsProfilePictureDialogOpen] =
    useState(false);
  const [isCoverImageDialogOpen, setIsCoverImageDialogOpen] = useState(false);

  // Add new state for companies
  const [showCompanyDialog, setShowCompanyDialog] = useState(false);
  console.log(profile);
  // Mock data for companies (replace with actual data from your profile)

  // Get current company and other companies
  const currentOrganization = otherOrganizations[otherOrganizations.length - 1];
  const profileUrl =
    profile && user?.publicProfileId
      ? `https://careerbox.com/profile/${user.publicProfileId
          .toLowerCase()
          .replace(/\s+/g, "-")}`
      : "";

  const handleEditProfile = () => {
    setIsEditProfileDialogOpen(true);
  };

  const handleShareProfile = () => {
    setIsShareProfileDialogOpen(true);
  };

  const handleAddProfileSections = () => {
    setIsAddSectionDialogOpen(true);
  };

  // Image update handlers
  const handleOpenProfilePictureDialog = () => {
    setIsProfilePictureDialogOpen(true);
  };

  const handleOpenCoverImageDialog = () => {
    setIsCoverImageDialogOpen(true);
  };

  // Navigation handlers for Followers and Following
  const navigateToFollowers = () => {
    router.push(`/profile/${user.id}/followers`);
  };

  const navigateToFollowing = () => {
    router.push(`/profile/${user.id}/following`);
  };

  // Comprehensive logging for social links
  useEffect(() => {}, [user.socialLinks]);

  // Utility function to validate and sanitize image sources
  const getValidImageSource = (imageUrl?: string | null): string | null => {
    // Check if imageUrl is undefined, null, or an empty string
    if (!imageUrl || imageUrl.trim() === "") {
      return null;
    }

    // Optional: Add URL validation if needed
    try {
      // Attempt to create a URL object to validate the source
      new URL(imageUrl);
      return imageUrl;
    } catch {
      // If URL is invalid, return null
      console.warn(`Invalid image URL: ${imageUrl}`);
      return null;
    }
  };

  // Social Media Icon Component with extensive logging
  const SocialMediaIcon = ({
    Icon,
    url,
    platform,
    className = "",
  }: {
    Icon: React.ComponentType<{ className?: string }>;
    url?: string | null;
    platform: string;
    className?: string;
  }) => {
    // Always log, even if URL is null

    // Provide a fallback URL if no URL is given
    const safeUrl = url || `https://www.${platform}.com`;

    return (
      <Link
        href={safeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          p-2 rounded-full transition-all duration-300 
          hover:bg-gray-100 hover:scale-110 
          inline-flex items-center justify-center
          ${className}
        `}
      >
        <Icon className="w-5 h-5 text-gray-600 hover:text-blue-600" />
      </Link>
    );
  };

  // Get safe image sources with fallback
  const safeProfilePicture =
    getValidImageSource(user.profilePicture) || "/images/avatars/no-avatar.svg";
  const safeCoverImage =
    getValidImageSource(user.coverImage) || "/images/cover.png";

  // Debug logging for image sources
  useEffect(() => {}, [safeProfilePicture, safeCoverImage]);

  // Handle company click
  const handleCompanyClick = (companyId: number) => {
    setShowCompanyDialog(false); // Close the dialog
    router.push(`/business/${companyId}`);
  };
  console.log(currentOrganization);
  return (
    <>
      <div className="cardStyle">
        {/* Banner */}
        <div className="relative h-full lg:h-[200px] w-full overflow-hidden">
          {safeCoverImage && (
            <img
              src={safeCoverImage}
              alt="Profile Banner"
              className="object-cover transition-transform duration-500 group-hover:scale-110 brightness-98 group-hover:brightness-100"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <button
            className="absolute top-4 right-4 w-8 h-8 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:shadow-lg transition-all group/edit"
            onClick={handleOpenCoverImageDialog}
          >
            <Pencil className="w-4 h-4 text-gray-700 group-hover/edit:scale-110 transition-transform" />
          </button>
          <button
            className="absolute top-4 right-16 w-8 h-8 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:shadow-lg transition-all group/edit"
            onClick={handleShareProfile}
          >
            <Share2 className="w-4 h-4 text-gray-700 group-hover/edit:scale-110 transition-transform" />
          </button>
        </div>

        {/* Profile Picture and User Details */}
        <div className="px-[10px] lg:px-6 pt-4 pb-2">
          {/* Profile Picture */}
          <div className="relative -mt-16 mb-4 z-10">
            <div className="relative w-[80px] h-[80px] lg:w-32 lg:h-32 rounded-full border-[2px] lg:border-4 border-white shadow-xl group/avatar">
              {safeProfilePicture && (
                <img
                  src={safeProfilePicture}
                  alt={user.name || "User Profile"}
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover/avatar:scale-110"
                />
              )}
              <button
                className="absolute bottom-0 right-0 w-[25px] h-[25px] lg:w-8 lg:h-8 bg-white/90 border border-gray-200 rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-all"
                onClick={handleOpenProfilePictureDialog}
              >
                <Pencil className="w-[15px] h-[15px] lg:w-4 lg:h-4 text-gray-700" />
              </button>
            </div>
          </div>

          {/* User Details in 2 Columns */}
          <div className="flex flex-wrap md:flex-nowrap space-x-0 md:space-x-6 space-y-6 md:space-y-0">
            {/* Left Column - User Info (2/3) */}
            <div className=" w-full md:w-2/3 space-y-2">
              <div className="flex items-center">
                <h2 className="text-[20px] lg:text-2xl font-normal text-gray-800">
                  {user.name}
                </h2>
                <Button
                  variant="outline"
                  className="ml-6 text-sm rounded-full border-dotted border-blue-600 text-blue-600 hover:bg-blue-100"
                  onClick={() => {
                    /* Handle verification logic */
                  }}
                >
                  <Verified className="w-6 h-6 text-blue-600 mr-2" />
                  Be Verified
                </Button>
              </div>
              <p className="text-gray-600">{user.designation}</p>
              {user.location && user.location.trim() !== "" && (
                <div className="flex items-center text-gray-500 space-x-2 mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
              )}

              {/* <a
                href={`https://api.whatsapp.com/send?text=Hello! I would like to connect with you.`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-2 text-blue-600"
              >
                <ArrowBigRightDashIcon className="w-4 h-4" />
                IT Consulting Services
              </a> */}
              {user.customButton?.linkUrl && user.customButton?.linkText && (
                <a
                  href={user.customButton.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center gap-2 text-blue-600"
                >
                  <ArrowBigRightDashIcon className="w-4 h-4" />
                  {user.customButton.linkText}
                </a>
              )}
            </div>

            {/* Right Column - Professional Badges (1/3) */}
            <div className="w-full md:w-1/3 flex flex-col items-start md:items-end space-y-2">
              <div className="flex flex-col items-start md:items-end gap-0 md:gap-2 w-full">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-full flex items-center gap-2"
                  >
                    <Briefcase className="w-4 h-4" />
                    Open to Work
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-purple-50 text-purple-700 hover:bg-purple-100 px-3 py-1 rounded-full flex items-center gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    Freelance
                  </Badge>
                </div>

                {user.badges?.map((badge) => (
                  <Badge
                    key={badge}
                    variant="secondary"
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1 rounded-full"
                  >
                    {badge}
                  </Badge>
                ))}

                {/* Social Media Links */}
                <div className="flex items-center justify-start md:justify-end space-x-2 mt-4 w-full">
                  <SocialMediaIcon
                    Icon={Globe2}
                    url={user.socialLinks?.website}
                    platform="website"
                    className="hover:bg-blue-50 hover:text-blue-600"
                  />
                  <SocialMediaIcon
                    Icon={Linkedin}
                    url={user.socialLinks?.linkedin}
                    platform="linkedin"
                    className="hover:bg-blue-50 hover:text-blue-600"
                  />
                  <SocialMediaIcon
                    Icon={Github}
                    url={user.socialLinks?.github}
                    platform="github"
                    className="hover:bg-gray-50 hover:text-gray-800"
                  />
                  <SocialMediaIcon
                    Icon={Twitter}
                    url={user.socialLinks?.twitter}
                    platform="twitter"
                    className="hover:bg-blue-50 hover:text-blue-400"
                  />
                  <SocialMediaIcon
                    Icon={Facebook}
                    url={user.socialLinks?.facebook}
                    platform="facebook"
                    className="hover:bg-blue-50 hover:text-blue-700"
                  />
                </div>

                {/* Companies Section */}
                <div className="flex flex-col items-end mt-4 w-full">
                  {currentOrganization && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {currentOrganization.profileImage ? (
                          <img
                            src={currentOrganization.profileImage}
                            alt={
                              currentOrganization.profileInfo.organizationName
                            }
                            className="w-6 h-6 rounded object-cover"
                          />
                        ) : (
                          <Building2 className="w-6 h-6 text-gray-400" />
                        )}
                        <span className="ml-2 font-semibold text-sm text-gray-700">
                          {currentOrganization.profileInfo.organizationName}
                        </span>
                      </div>
                      {otherOrganizations.length > 0 && (
                        <button
                          onClick={() => setShowCompanyDialog(true)}
                          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
                        >
                          <span>+{otherOrganizations.length}</span>
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Followers, Followings, and Buttons - Full Width */}
        <div className="w-full px-[10px] lg:px-6 py-4 space-y-[20px] ">
          <div className="flex items-center justify-between">
            {/* Followers and Following */}
            <div className="flex items-center gap-6">
              <div
                className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer group/stat"
                onClick={navigateToFollowers}
              >
                <span className="font-bold text-xl text-blue-600 group-hover/stat:text-blue-600">
                  {user.followers}K+
                </span>
                <span className="text-sm text-gray-600 font-medium group-hover/stat:text-blue-600">
                  Followers
                </span>
              </div>
              <div
                className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer group/stat"
                onClick={navigateToFollowing}
              >
                <span className="font-bold text-xl text-blue-600 group-hover/stat:text-blue-600">
                  {user.following}
                </span>
                <span className="text-sm text-gray-600 font-medium group-hover/stat:text-blue-600">
                  Following
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap justify-start gap-2">
            <Button
              variant="outline"
              className="rounded-full px-4 py-2 text-[12px] md:text-[16px] border-blue-500 text-blue-600 hover:bg-blue-100 hover:border-blue-600 transition-colors font-normal group"
              onClick={handleAddProfileSections}
            >
              <Plus className="w-3 h-3 md:w-4 md:h-4 mr-1 group-hover:rotate-180 transition-transform" />
              Add Profile Sections
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-2 md:px-4 py-2 text-[12px] md:text-[16px] border-blue-500 text-blue-600 hover:bg-blue-100 hover:border-blue-600 transition-colors font-normal group"
              onClick={handleEditProfile}
            >
              <Pencil className="w-3 h-3 md:w-4 md:h-4 mr-1 group-hover:rotate-180 transition-transform" />
              Edit Profile
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-2 md:px-4 py-2 text-[12px] md:text-[16px] border-blue-500 text-blue-600 hover:bg-blue-100 hover:border-blue-600 transition-colors font-normal group"
              onClick={handleShareProfile}
            >
              <Share2 className="w-3 h-3 md:w-4 md:h-4 mr-1 group-hover:rotate-180 transition-transforms" />
              Share
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-2 md:px-4 py-2 text-[12px] md:text-[16px] border-blue-500 text-blue-600 hover:bg-blue-100 hover:border-blue-600 transition-colors font-normal group"
              onClick={() => {
                /* Open More Options Menu */
              }}
            >
              <Menu className="w-3 h-3 md:w-4 md:h-4 mr-1 group-hover:rotate-180 transition-transforms" />
              More
            </Button>
          </div>
        </div>
      </div>

      {/* Companies Dialog */}
      {showCompanyDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Companies & Experience</h3>
              <button
                onClick={() => setShowCompanyDialog(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {otherOrganizations.map((organization) => (
                <button
                  key={organization._id}
                  onClick={() => handleCompanyClick(organization._id)}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg w-full transition-colors duration-200 cursor-pointer group"
                >
                  {organization.profileImage ? (
                    <img
                      src={organization.profileImage}
                      alt={organization.profileInfo.organizationName}
                      className="w-10 h-10 rounded object-cover group-hover:shadow-md transition-shadow"
                    />
                  ) : (
                    <Building2 className="w-10 h-10 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  )}
                  <div className="text-left">
                    <h5 className="font-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                      {organization.profileInfo.organizationName}
                    </h5>
                    <p className="text-sm text-gray-500">Founder</p>
                  </div>
                  {organization.isVerified && (
                    <Badge className="ml-auto bg-green-100 text-green-800 text-xs">
                      Current
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dialogs */}
      {isEditProfileDialogOpen && (
        <EditProfileDialog
          open={isEditProfileDialogOpen}
          onOpenChange={setIsEditProfileDialogOpen}
          user={{
            name: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || "",
            location: user?.location || "",
            designation: user?.designation || "",
            about: user?.about || "",
          }}
        />
      )}
      {isShareProfileDialogOpen && (
        <ShareProfileDialog
          open={isShareProfileDialogOpen}
          onOpenChange={setIsShareProfileDialogOpen}
          profileUrl={profileUrl}
        />
      )}
      {isAddSectionDialogOpen && (
        <AddProfileSectionDialog
          open={isAddSectionDialogOpen}
          onOpenChange={setIsAddSectionDialogOpen}
        />
      )}

      {/* Profile Image Dialogs */}
      {isProfilePictureDialogOpen && (
        <ProfileImageDialog
          open={isProfilePictureDialogOpen}
          onOpenChange={setIsProfilePictureDialogOpen}
          imageType="profile"
          currentImage={user?.profilePicture || ""}
        />
      )}
      {isCoverImageDialogOpen && (
        <ProfileImageDialog
          open={isCoverImageDialogOpen}
          onOpenChange={setIsCoverImageDialogOpen}
          imageType="cover"
          currentImage={user?.coverImage || ""}
        />
      )}
    </>
  );
};
