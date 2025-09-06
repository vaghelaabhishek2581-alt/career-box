import { boolean } from 'zod'
import { User as AuthUser } from './auth'
import React from 'react'

/**
 * Enhanced User Profile
 * Extends the base User type with profile-specific fields
 */
export interface UserProfile extends AuthUser {
  username: string
  publicProfileId?: string
  designation: string
  location: string
  profilePicture: string
  coverImage: string
  about?: string
  followers: number
  following: number
  verified: boolean
  status: UserStatus
  createdAt: string
  updatedAt: string
  badges?: string[]
  socialLinks?: SocialLinks
  customButton?: CustomButton
}

export type UserStatus =
  | 'active'
  | 'inactive'
  | 'suspended'
  | 'pending'
  | 'deleted'

/**
 * Social media links for user profiles
 */
export interface SocialLinks {
  linkedin?: string | null
  github?: string | null
  twitter?: string | null
  facebook?: string | null
  website?: string | null
  instagram?: string | null
}

/**
 * Props for UserDetailsSection component
 */
export interface UserDetailsSectionProps {
  user: UserProfile
}

/**
 * Skill interface for SkillsSection
 */
export interface Skill {
  id?: string
  name: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  endorsements?: number
  category?: string
}

/**
 * Position within a company (used in Experience)
 */
export interface Position {
  _id?: string
  title: string
  type: string
  startDate: string
  endDate?: string
  location: string
  locationType: string
  description?: string
  skills: string[]
  isCurrentRole?: boolean
}

/**
 * Experience interface for ExperienceSection
 */
export interface Experience {
  _id?: string
  company: string
  logo?: string
  duration?: string
  positions?: Position[]
  designation?: string
  startDate?: string
  endDate?: string
  location?: string
  isCurrentRole?: boolean
  description?: string
}

/**
 * Education interface for EducationSection
 * Matches the interface defined in EducationSection.tsx
 */
export interface Education {
  _id: string
  degree: string
  courseName: string
  fieldOfStudy: string
  institution: string
  examBoard?: string
  passingYear: string
  grade: string | null
  logo?: string
  // Optional fields for compatibility
  startYear?: string
  endYear?: string
  isCurrentlyStudying?: boolean
  description?: string
}

/**
 * Language interface for LanguageSection
 */
export interface Language {
  id?: string
  name: string
  level: 'Beginner' | 'Conversational' | 'Intermediate' | 'Fluent' | 'Native'
}

/**
 * Certificate interface
 */
export interface Certificate {
  id: string
  name: string
  issuingOrganization: string
  issueDate: string
  expirationDate?: string
  credentialId?: string
  credentialUrl?: string
}

/**
 * Completion Item - Specific interface for CompleteProfileSection component
 * Matches the interface in CompleteProfileSection.tsx
 */
export interface CompletionItem {
  name: string
  completed: boolean
  icon?: React.ComponentType // Make optional
  text?: string // Make optional
}

/**
 * Connection suggestion (People you may know)
 */
// export interface ConnectionSuggestion {
//   id: string;
//   name: string;
//   designation: string;
//   profilePicture: string;
//   mutualConnections: number;
// }

/**
 * Person - Specific interface for PeopleYouMayKnowSection component
 * Matches the interface in PeopleYouMayKnowSection.tsx
 */
export interface Person {
  id: string
  name: string
  designation: string
  profilePicture: string
  mutualConnections: number
  title?: string // Make optional
  image?: string // Make optional
}

/**
 * About section props
 */
export interface AboutSectionProps {
  about?: string
  interests?: string[]
  badges?: string[]
  user?: Partial<UserProfile>
  onProfileUpdate?: (updatedProfile: any) => void
}

/**
 * Skills section props
 */

/**
 * Experience section props
 */
export interface ExperienceSectionProps {
  experiences: Experience[]
  onEditExperience?: (experience: Experience) => void
  onDeleteExperience?: (experienceId: string) => void
  onAddExperience?: (experience: Experience) => void
}

/**
 * Education section props
 */
export interface EducationSectionProps {
  educations: Education[] // Alternative prop name
  setEducations: React.Dispatch<React.SetStateAction<Education[]>>
}

/**
 * Language section props
 */
export interface LanguageSectionProps {
  languages: Language[]
  onUpdateLanguages?: (languages: Language[]) => void
}

/**
 * Complete profile section props
 */
export interface CompleteProfileSectionProps {
  completionItems: CompletionItem[]
}

/**
 * People you may know section props
 */
export interface PeopleYouMayKnowSectionProps {
  people: Person[]
}

/**
 * Complete user profile data
 */
// export interface UserProfileData {
//   profile: UserProfile;
//   about: string;
//   interests: string[];
//   skills: Skill[];
//   experiences: Experience[];
//   educations: Education[];
//   languages: Language[];
//   certificates?: Certificate[];
//   profileCompletion: CompletionItem[];
//   connectionSuggestions?: ConnectionSuggestion[];
// }

// Dialog component interfaces

/**
 * Props for AddEducationDialog component
 */
export interface AddEducationDialogProps {
  open: boolean
  title: string
  onOpenChange: (open: boolean) => void
  initialData?: {
    _id: any
    courseLevel?: string
    courseName?: string
    fieldOfStudy?: string
    specialization?: string
    institution?: string
    examBoard?: string
    passingYear?: string
    isCurrently?: boolean
  }
}

/**
 * Props for AddExperienceDialog component
 */
export interface AddExperienceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData?: Experience | Position // Allow both types
  onSave: (experience: Experience | Position) => void
  mode?: 'experience' | 'position'
}

/**
 * Props for EditSkillsDialog component
 */
export interface EditSkillsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Props for EditLanguagesDialog component
 */
export interface EditLanguagesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Props for EditProfileDialog component
 */
export interface EditProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: {
    name?: string
    email?: string
    phone?: string
    location?: string
    designation?: string
    about?: string
    interests?: string[]
    badges?: string[]
    currentPosition?: string
    companyName?: string
    industry?: string
    skills?: Skill[]
    languages?: Language[]
    education?: string
    certifications?: string[]
    socialLinks?: {
      linkedin?: string
      twitter?: string
      facebook?: string
      github?: string
    }
  }
  onSave?: (userData: any) => void
}

/**
 * Interface for profile sections in AddProfileSectionDialog
 */
export interface ProfileSection {
  name: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  dialogComponent: React.ComponentType<any>
}

/**
 * Props for AddProfileSectionDialog component
 */
export interface AddProfileSectionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Basic Profile Details Interfaces
 */
export interface BasicProfileFormData {
  firstName: string
  middleName?: string
  lastName: string
  professionalHeadline: string
  userId?: string
  about?: string
  dateOfBirth: string
  publicProfileId: string
  gender: 'Male' | 'Female' | 'Other' | 'Prefer_not_to_say'
  professionalBadges?: { value: string }[]
  interests?: { value: string }[]
  displayOnPublicProfile?: boolean
}

export interface BasicProfileDetailsProps {
  setIsSkillsDialogOpen: (boolean: any) => void
  setIsLanguagesDialogOpen: (boolean: any) => void
}

/**
 * Contact Details Interfaces
 */
export interface PhoneNumber {
  number: string
  countryCode: string
  verified?: boolean
  showOnProfile?: boolean
}

export interface EmailContact {
  email: string
  verified: boolean
  showOnProfile: boolean
}

export interface Website {
  type: string
  url: string
  showOnProfile?: boolean
}

export interface Location {
  city: string
  country: string
  showOnProfile: boolean
}

export interface SocialLink {
  platform: string
  url: string
  showOnProfile?: boolean
}

export interface CustomButton {
  linkText: string
  linkUrl: string
  showOnProfile?: boolean
}

/**
 * Industry Details Interfaces
 */
export interface BadgeItem {
  value: string
}

export interface InterestItem {
  value: string
}

export interface IndustryDetailsData {
  currentPosition: string
  industry: string
  professionalBadges?: BadgeItem[]
  interests?: InterestItem[]
  showOnProfile: boolean
}

export interface IndustryDetailsProps {
  initialData?: Partial<IndustryDetailsData>
  onSave?: (data: IndustryDetailsData) => void
}

/**
 * Constants for profile components
 */
export const WEBSITE_TYPES = [
  'Personal Blog',
  'Portfolio',
  'Professional Website',
  'Company Website',
  'Other'
]

export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'India',
  'Germany',
  'France',
  'Japan',
  'Brazil',
  'China',
  'Other'
]

export const SOCIAL_PLATFORMS = [
  'LinkedIn',
  'Twitter',
  'GitHub',
  'Facebook',
  'Instagram',
  'YouTube',
  'Medium',
  'Dribbble',
  'Behance',
  'Other'
]

export const INDUSTRY_OPTIONS = [
  'Healthcare',
  'Technology',
  'Finance',
  'Education',
  'Manufacturing',
  'Retail',
  'Consulting',
  'Other'
]

export const POSITION_OPTIONS = [
  'Software Engineer at Tech Corp',
  'Product Manager at Innovation Inc',
  'Data Scientist at Analytics Ltd',
  'Marketing Specialist at Global Media',
  'Sales Representative at Solutions Co',
  'Customer Support at Service Pro',
  'HR Manager at Talent Enterprises',
  'Financial Analyst at Finance Group',
  'Graphic Designer at Creative Studio',
  'Operations Manager at Business Solutions'
]

/**
 * Contact Details Props Interface
 */
export interface ContactDetailsProps {
  initialData?: {
    phoneNumbers?: PhoneNumber[]
    emails?: EmailContact[]
    websites?: Website[]
    locations?: Location[]
    socialLinks?: SocialLink[]
    customButton?: CustomButton
  }
  onSave?: (data: {
    phoneNumbers: PhoneNumber[]
    emails: EmailContact[]
    websites: Website[]
    locations: Location[]
    socialLinks: SocialLink[]
    customButton: CustomButton
  }) => void
}
export interface ContactDetailsType {
  phoneNumbers?: PhoneNumber[]
  emailAddresses?: EmailContact[]
  websites?: Website[]
  locations?: Location[]
  socialLinks?: SocialLink[]
  customButton?: CustomButton
}

/**
 * ShareProfileDialog Props Interface
 */
export interface ShareProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  profileUrl: string
  onCopy?: (url: string) => void
  onShare?: (platform: string) => void
}

/**
 * Social Share Link Interface for ShareProfileDialog
 */
export interface SocialShareLink {
  name: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  color: string
  shareUrl: string
}

/**
 * ProfileImageDialog Props Interface
 */
export interface ProfileImageDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  imageType: 'profile' | 'cover'
  currentImage: string
  onSave?: (file: File) => void
}

/**
 * Props for AddProjectDialog component
 */
// export interface AddProjectDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   initialProject?: any;
//   onSave: (project: any) => void;
// }

/**
 * Interface for profile sections in AddProfileSectionDialog
 */
export interface ProfileSection {
  name: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  dialogComponent: React.ComponentType<any>
}

/**
 * Props for AddProfileSectionDialog component
 */
export interface AddProfileSectionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Represents a position within a job experience
 */
// export interface Position {
//   id: string
//   title: string
//   type: string
//   startDate: string
//   endDate?: string
//   location: string
//   locationType: string
//   description?: string
//   skills: string[]
//   isCurrentRole?: boolean
// }
// export interface Position {
//   _id: string
//   title: string
//   type: string
//   startDate: string
//   endDate?: string
//   location: string
//   locationType: string
//   description?: string
//   skills: string[]
//   isCurrentRole?: boolean
// }
/**
 * Interface for quick links in QuickLinksSection
 */
export interface QuickLink {
  text: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}
