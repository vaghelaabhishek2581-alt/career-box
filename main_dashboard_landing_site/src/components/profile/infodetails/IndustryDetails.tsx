import React, { useRef } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Briefcase, PlusCircle, Trash2, Award, Tags } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  IndustryDetailsProps,
  IndustryDetailsData,
  INDUSTRY_OPTIONS,
  POSITION_OPTIONS,
} from "@/types/user";

// Validation Schema
const industryDetailsSchema = z.object({
  currentPosition: z.string().min(1, "Current position is required"),
  industry: z.string().min(1, "Industry is required"),
  professionalBadges: z.array(z.object({ value: z.string() })).optional(),
  interests: z.array(z.object({ value: z.string() })).optional(),
  showOnProfile: z.boolean().default(true),
});

export function IndustryDetails({
  initialData = {},
  onSave,
}: IndustryDetailsProps) {
  // Form initialization
  const form = useForm<IndustryDetailsData>({
    resolver: zodResolver(industryDetailsSchema),
    defaultValues: {
      currentPosition: initialData.currentPosition || "",
      industry: initialData.industry || "",
      professionalBadges: initialData.professionalBadges || [],
      interests: initialData.interests || [],
      showOnProfile: initialData.showOnProfile ?? true,
    },
  });

  // Refs for input fields
  const badgeInputRef = useRef<HTMLInputElement>(null);
  const interestInputRef = useRef<HTMLInputElement>(null);

  // Field Arrays for Dynamic Fields
  // Submission Handler
  const onSubmit = (data: IndustryDetailsData) => {
    onSave?.(data);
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

  // Helper function to add interest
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
    <Form {...form}>
      <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card className="w-full rounded-3xl">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="mr-3 text-blue-600" />
              Professional Details
            </CardTitle>
            <CardDescription>
              Update your professional information and career details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current Position */}
            <FormField
              control={form.control}
              name="currentPosition"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Position</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select your current position" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {POSITION_OPTIONS.map((position) => (
                        <SelectItem key={position} value={position}>
                          {position}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full mt-2 flex items-center justify-center space-x-2 rounded-xl"
                    onClick={() => {
                      // TODO: Implement logic for adding a new custom position
                      // This could open a modal, show additional input, or trigger a custom position flow
                    }}
                  >
                    <PlusCircle className="w-5 h-5 text-blue-500 mr-2" />
                    <span>Add New Position</span>
                  </Button>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Current Industry */}
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {INDUSTRY_OPTIONS.map((ind) => (
                        <SelectItem key={ind} value={ind}>
                          {ind}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
              name="showOnProfile"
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
            <div className="flex justify-end mt-6">
              <Button
                type="submit"
                className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl py-2 transition-colors"
              >
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
