"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Calendar,
  Tags,
  Plus,
  Globe,
  Award,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BasicProfileDetailsProps,
  BasicProfileFormData,
  Skill,
} from "@/types/user";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { Switch } from "@/components/ui/switch";
import { updateBasicProfile } from "@/store/slices/profileSlice";

// Validation Schema
const basicProfileSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  middleName: z.string().optional(),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  professionalHeadline: z
    .string()
    .max(500, "Professional headline must be less than 500 characters"),
  userId: z.string().optional(),
  about: z
    .string()
    .max(500, "About section must be 500 characters or less")
    .optional(),
  dateOfBirth: z.string().refine(
    (date) => {
      const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
      const match = date.match(dateRegex);

      if (!match) return false;

      const [, day, month, year] = match;

      const parsedDate = new Date(
        parseInt(year),
        parseInt(month) - 1,
        parseInt(day)
      );

      const minAge = new Date();
      minAge.setFullYear(minAge.getFullYear() - 16);

      return (
        parsedDate.getDate() === parseInt(day) &&
        parsedDate.getMonth() === parseInt(month) - 1 &&
        parsedDate.getFullYear() === parseInt(year) &&
        parsedDate <= minAge
      );
    },
    {
      message:
        "Invalid date. Must be in DD/MM/YYYY format and at least 16 years old.",
    }
  ),
  publicProfileId: z
    .string()
    .min(3, "Public Profile ID must be at least 3 characters")
    .max(50, "Public Profile ID must be less than 50 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Public Profile ID can only contain letters, numbers, and underscores"
    )
    .refine(
      (value) => !value.includes(" "),
      "Public Profile ID cannot contain spaces"
    ),
  professionalBadges: z.array(z.object({ value: z.string() })).optional(),
  interests: z.array(z.object({ value: z.string() })).optional(),
  displayOnPublicProfile: z.boolean().optional(),
  gender: z.enum(["Male", "Female", "Other", "Prefer_not_to_say"]),
});

export function BasicProfileDetails({
  setIsSkillsDialogOpen,
  setIsLanguagesDialogOpen,
}: BasicProfileDetailsProps) {
  const user = useAppSelector((state) => state.profile.profile);
  const initialData = user?.profileInformation?.basicProfile;
  const badgeInputRef = useRef<HTMLInputElement>(null);
  const interestInputRef = useRef<HTMLInputElement>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [languages, setLanguages] = useState<Skill[]>([]);
  useEffect(() => {
    setSkills(user?.professionalDetails?.professionalSkills);
    setLanguages(user?.perferLanguages);
  }, [user]);
  const form = useForm<BasicProfileFormData>({
    resolver: zodResolver(basicProfileSchema),
    defaultValues: {
      firstName: initialData?.firstName || "",
      middleName: initialData?.middleName || "",
      lastName: initialData?.lastName || "",
      professionalHeadline: initialData?.professionalHeadline || "",
      userId: initialData?.userId || "",
      about: initialData?.about || "",
      dateOfBirth: initialData?.dateOfBirth || "",
      publicProfileId: initialData?.publicProfileId || "",
      gender: initialData?.gender || "prefer_not_to_say",
      professionalBadges: initialData?.professionalBadges || [],
      interests: initialData?.interests || [],
      displayOnPublicProfile: initialData?.displayOnPublicProfile || false,
    },
  });
  const dispatch = useAppDispatch();
  const onSubmit = (data: BasicProfileFormData) => {
    dispatch(updateBasicProfile({ basicProfile: data }));
  };
  // Helper function to add badge
  const handleAddBadge = () => {
    if (badgeInputRef.current) {
      const value = badgeInputRef.current.value.trim();
      if (value) {
        // Use form.setValue to ensure reactive updates
        const currentBadges = form.getValues("professionalBadges") || [];
        form.setValue("professionalBadges", [...currentBadges, { value }], {
          shouldValidate: true,
        });
        badgeInputRef.current.value = "";
      }
    }
  };
  const handleAddInterest = () => {
    if (interestInputRef.current) {
      const value = interestInputRef.current.value.trim();
      if (value) {
        // Use form.setValue to ensure reactive updates
        const currentInterests = form.getValues("interests") || [];
        form.setValue("interests", [...currentInterests, { value }], {
          shouldValidate: true,
        });
        interestInputRef.current.value = "";
      }
    }
  };

  return (
    <Card className="bg-white dark:bg-gray-800 shadow-lg rounded-3xl">
      <Form {...form}>
        <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-3 text-green-600" />
              Personal Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name*</FormLabel>
                    <FormControl>
                      <Input
                      autoComplete="nope"
                        placeholder="Enter first name"
                        {...field}
                        className="rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="middleName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Middle Name</FormLabel>
                    <FormControl>
                      <Input
                      autoComplete="nope"
                        placeholder="Optional"
                        {...field}
                        className="rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name*</FormLabel>
                    <FormControl>
                      <Input
                      autoComplete="nope"
                        placeholder="Enter last name"
                        {...field}
                        className="rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date of Birth*</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                        autoComplete="nope"
                          type="text"
                          placeholder="DD/MM/YYYY"
                          value={field.value}
                          onChange={(e) => {
                            let value = e.target.value.replace(/[^0-9]/g, "");
                            if (value.length > 8) value = value.slice(0, 8);

                            let formatted = "";
                            if (value.length > 0)
                              formatted += value.slice(0, 2);
                            if (value.length > 2)
                              formatted += "/" + value.slice(2, 4);
                            if (value.length > 4)
                              formatted += "/" + value.slice(4, 8);

                            field.onChange(formatted);
                          }}
                          className="rounded-xl pr-10"
                        />
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                      </div>
                    </FormControl>
                    <FormDescription>
                      Enter your date of birth in DD/MM/YYYY format. You must be
                      at least 16 years old.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                        <SelectItem value="Prefer_not_to_say">
                          Prefer Not to Say
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="professionalHeadline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Professional Headline</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Your professional title"
                      className="w-full rounded-xl resize-y min-h-[60px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Brief description of your professional role
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="publicProfileId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Public Profile ID</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <span className="mr-2 text-muted-foreground text-sm">
                        Careerbox.in/
                      </span>
                      <Input
                      autoComplete="nope"
                        placeholder="username"
                        className="w-full rounded-xl"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    Choose a unique identifier for your public profile. Use only
                    letters, numbers, and underscores.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="about"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>About Me</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us a bit about yourself"
                      {...field}
                      className="rounded-xl min-h-[120px]"
                    />
                  </FormControl>
                  <FormDescription>Maximum 500 characters</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Professional Badges */}
            <div className="space-y-2">
              <FormLabel className="flex items-center">
                <Award className="mr-2 w-4 h-4 text-purple-500" />
                Professional Badges
              </FormLabel>
              <div className="flex space-x-2 mb-2">
                <Input
                autoComplete="nope"
                  ref={badgeInputRef}
                  placeholder="Add a professional badge"
                  className="rounded-xl"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddBadge();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={handleAddBadge}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.watch("professionalBadges")?.map((badge, index) => (
                  <div
                    key={`badge-${index}`}
                    className="
                      bg-purple-50 
                      dark:bg-gray-700 
                      text-purple-600 
                      dark:text-purple-300 
                      px-3 
                      py-1 
                      rounded-full 
                      text-sm 
                      flex 
                      items-center 
                      space-x-2
                    "
                  >
                    <span>{badge.value}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="w-4 h-4 rounded-full hover:bg-purple-100 dark:hover:bg-gray-600"
                      onClick={() => {
                        const currentBadges =
                          form.getValues("professionalBadges") || [];
                        form.setValue(
                          "professionalBadges",
                          currentBadges.filter((_, i) => i !== index),
                          { shouldValidate: true }
                        );
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-2">
              <FormLabel className="flex items-center">
                <Tags className="mr-2 w-4 h-4 text-teal-500" />
                Interests
              </FormLabel>
              <div className="flex space-x-2 mb-2">
                <Input
                autoComplete="nope"
                  ref={interestInputRef}
                  placeholder="Add an interest"
                  className="rounded-xl"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddInterest();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={handleAddInterest}
                >
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.watch("interests")?.map((interest, index) => (
                  <div
                    key={`interest-${index}`}
                    className="
                      bg-teal-50 
                      dark:bg-gray-700 
                      text-teal-600 
                      dark:text-teal-300 
                      px-3 
                      py-1 
                      rounded-full 
                      text-sm 
                      flex 
                      items-center 
                      space-x-2
                    "
                  >
                    <span>{interest.value}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="w-4 h-4 rounded-full hover:bg-teal-100 dark:hover:bg-gray-600"
                      onClick={() => {
                        const currentInterests =
                          form.getValues("interests") || [];
                        form.setValue(
                          "interests",
                          currentInterests.filter((_, i) => i !== index),
                          { shouldValidate: true }
                        );
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Show on Profile */}
            <FormField
              control={form.control}
              name="displayOnPublicProfile"
              render={({ field }) => (
                <div className="flex items-center justify-between bg-blue-50/50 dark:bg-gray-700/30 p-3 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Display on Public Profile
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      (Visible to other users)
                    </span>
                  </div>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
                  />
                </div>
              )}
            />

            {/* Save Button */}
            <div className="flex justify-end mt-6">
              <Button
                type="submit"
                className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl py-2 transition-colors"
              >
                Save Changes
              </Button>
            </div>
          </CardContent>
        </form>
      </Form>
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Tags className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-medium">Skills</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSkillsDialogOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" /> Edit
          </Button>
        </div>
        {skills?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {skill.name}
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({skill.level})
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No skills added yet</p>
        )}
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl mt-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-medium">Languages</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLanguagesDialogOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" /> Edit
          </Button>
        </div>
        {languages?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {languages?.map((lang, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {lang.name}
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({lang.level})
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No languages added yet</p>
        )}
      </div>
    </Card>
  );
}
