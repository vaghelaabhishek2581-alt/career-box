"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserDetailsSection,
  AboutSection,
  SkillsSection,
  ExperienceSection,
  EducationSection,
  LanguageSection,
  CompleteProfileSection,
  PeopleYouMayKnowSection,
  QuickLinksSection,
} from "@/components/profile";
import {
  UserDetailsSkeleton,
  AboutSkeleton,
  SkillsSkeleton,
  ExperienceSkeleton,
  EducationSkeleton,
  LanguageSkeleton,
  CompletionSkeleton,
  PeopleYouMayKnowSkeleton,
} from "@/components/profile/skeletons/ProfileSkeletons";
import { UserProfile, Person, Experience, Education } from "@/types/user";

import { useAppDispatch, useAppSelector } from "@/store/store";
import { selectUser } from "@/store/slices/profileSlice";

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [educations, setEducations] = useState<Education[]>([]);
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector(selectUser);

  useEffect(() => {
    if (profile) {
      setEducations(profile?.professionalDetails?.educationDetails || []);
      setIsLoading(false);
    }
  }, [profile]);

  const mockProfileCompletion = [
    { name: "Add Profile Picture", completed: true },
    { name: "Add Cover Image", completed: true },
    { name: "Write About Section", completed: true },
    { name: "Add Work Experience", completed: true },
    { name: "Add Education", completed: true },
    { name: "Add Skills", completed: true },
  ];

  const mockPeopleYouMayKnow = [
    {
      id: "1",
      name: "John Doe",
      designation: "Software Engineer",
      profilePicture: "",
      mutualConnections: 12,
    },
    {
      id: "2",
      name: "Emily Chen",
      designation: "Product Manager",
      profilePicture: "",
      mutualConnections: 8,
    },
    {
      id: "3",
      name: "Michael Rodriguez",
      designation: "UX Designer",
      profilePicture: "",
      mutualConnections: 5,
    },
  ];

  return (
    <div className="min-h-screen font-inter antialiased">
      <div className="max-w-[auto] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-6">
          <div className="space-y-6">
            {isLoading ? (
              <>
                <UserDetailsSkeleton />
                <AboutSkeleton />
                <SkillsSkeleton />
                <ExperienceSkeleton />
                <EducationSkeleton />
                <LanguageSkeleton />
              </>
            ) : (
              <>
                <UserDetailsSection />
                <AboutSection />
                <SkillsSection />
                <ExperienceSection />
                <EducationSection
                  educations={educations}
                  setEducations={setEducations}
                />
                <LanguageSection />
              </>
            )}
          </div>

          <div className="space-y-6">
            {isLoading ? (
              <>
                <CompletionSkeleton />
                <PeopleYouMayKnowSkeleton />
              </>
            ) : (
              <>
                <CompleteProfileSection
                  completionItems={mockProfileCompletion}
                />
                <PeopleYouMayKnowSection
                  people={mockPeopleYouMayKnow as Person[]}
                />
                <QuickLinksSection />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
