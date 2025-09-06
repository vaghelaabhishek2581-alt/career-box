"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { PageHeading } from "@/components/settings/page-heading";

// Validation Schema
const basicProfileSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  middleName: z.string().optional(),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  headline: z
    .string()
    .max(120, "Headline must be 120 characters or less")
    .optional(),
  userId: z.string().optional(),
  about: z
    .string()
    .max(500, "About section must be 500 characters or less")
    .optional(),
  dateOfBirth: z.string().refine(
    (date) => {
      // Validate DD/MM/YYYY format
      const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
      const match = date.match(dateRegex);

      if (!match) return false;

      const [, day, month, year] = match;

      // Validate date components
      const parsedDate = new Date(
        parseInt(year),
        parseInt(month) - 1,
        parseInt(day)
      );

      // Check if date is valid and not in the future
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
  gender: z.enum(["Male", "Female", "Other", "Prefer_not_to_say"]),
});

type BasicProfileFormData = z.infer<typeof basicProfileSchema>;
export default function BasicProfilePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BasicProfileFormData>({
    resolver: zodResolver(basicProfileSchema),
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      headline: "",
      userId: "",
      about: "",
      dateOfBirth: "",
      gender: "Prefer_not_to_say",
    },
  });

  const onSubmit = async (data: BasicProfileFormData) => {
    setIsSubmitting(true);
    try {
      // TODO: Implement actual API call
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // Handle successful submission
    } catch (error) {
      // console.error("Submission Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div className="mx-auto p-[10px] lg:p-[25px]">
      <div className="mb-[10px]">
        <PageHeading
          required={true}
          req={false}
          path="/user/settings"
          title="Basic Profile Information"
          icon={User}
          description=""
          iconColor="text-blue-700"
          mainTitleStyle="text-blue-700 text-[18px] lg:text-[30px] font-medium"
          backIconStyle="text-blue-700"
        ></PageHeading>
      </div>
      <Form {...form}>
        <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="rounded-[16px] bg-white shadow-lg dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-3 text-green-600" />
                Personal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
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

              <div className="grid gap-4 md:grid-cols-2">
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
                              // Auto-format input to DD/MM/YYYY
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
                          <Calendar className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        </div>
                      </FormControl>
                      <FormDescription>
                        Enter your date of birth in DD/MM/YYYY format. You must
                        be at least 16 years old.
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

              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Professional Headline</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="nope"
                          placeholder="Your professional title"
                          {...field}
                          className="rounded-xl"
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
                  name="userId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>User ID</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="nope"
                          placeholder="Optional custom user ID"
                          {...field}
                          className="rounded-xl"
                        />
                      </FormControl>
                      <FormDescription>
                        Unique identifier for your profile
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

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
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="
                bg-gradient-to-r 
                from-blue-600 
                to-purple-600 
                text-white 
                hover:from-blue-700 
                hover:to-purple-700
              "
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <span className="mr-2">Saving</span>
                  <CheckCircle2 className="animate-pulse" />
                </div>
              ) : (
                "Save Profile"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}
