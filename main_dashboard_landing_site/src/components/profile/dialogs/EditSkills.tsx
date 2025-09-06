"use client";

import React, { useEffect, useState } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import { Tags, PlusCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EditSkillsDialogProps, Skill } from "@/types/user";
import { useDispatch } from "react-redux";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { selectUser, updateSkills } from "@/store/slices/profileSlice";

// Predefined Skill Levels
const SKILL_LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
] as const;

// Skill level type
type SkillLevel = (typeof SKILL_LEVELS)[number];

// Validation schema
const skillSchema = z.object({
  skills: z
    .array(
      z.object({
        name: z.string().min(2, "Skill name must be at least 2 characters"),
        level: z.enum(SKILL_LEVELS),
      })
    )
    .min(1, "At least one skill is required"),
});

// Form data type
type SkillFormData = z.infer<typeof skillSchema>;

export function EditSkillsDialog({
  open,
  onOpenChange,
}: EditSkillsDialogProps) {
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector(selectUser);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>(
    SKILL_LEVELS[0]
  );

  const form = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
    defaultValues: {
      skills: profile?.professionalDetails?.professionalSkills,
    },
  });

  const { reset } = form;

  useEffect(() => {
    if (profile && profile?.professionalDetails?.professionalSkills) {
      reset({
        skills: profile?.professionalDetails?.professionalSkills,
      });
    }
  }, [profile, reset]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const onSubmit = (data: SkillFormData) => {
    const professionalSkills: Skill[] = data.skills.map((skill) => ({
      name: skill.name,
      level: skill.level,
    }));
    dispatch(updateSkills({ professionalSkills }));
    onOpenChange(false);
  };

  const handleAddSkill = () => {
    if (newSkillName.trim()) {
      const isDuplicate = fields.some(
        (skill) =>
          skill.name.toLowerCase() === newSkillName.trim().toLowerCase()
      );
      if (!isDuplicate) {
        append({
          name: newSkillName.trim(),
          level: newSkillLevel,
        });
        setNewSkillName("");
        setNewSkillLevel(SKILL_LEVELS[0]);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Edit Skills"
      description="Manage your professional skills"
      icon={<Tags className="w-6 h-6 text-primary" />}
    >
      <FormProvider {...form}>
        <form autoComplete="off" 
          onSubmit={form.handleSubmit(onSubmit, (errors) => {
          })}
          className="space-y-6"
        >
          {/* New Skill Input */}
          <div className="flex space-x-4">
            <div className="flex-grow">
              <FormLabel>Skill Name</FormLabel>
              <Input
              autoComplete="nope"
                placeholder="Enter skill (e.g., React, Python)"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                onKeyDown={handleKeyPress}
                className="rounded-full border-2 border-gray-300 focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <FormLabel>Skill Level</FormLabel>
              <Select
                value={newSkillLevel}
                onValueChange={(value: SkillLevel) => setNewSkillLevel(value)}
              >
                <SelectTrigger className="w-[180px] rounded-full">
                  <SelectValue placeholder="Select Level" />
                </SelectTrigger>
                <SelectContent>
                  {SKILL_LEVELS.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                type="button"
                onClick={handleAddSkill}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-2 transition-colors"
              >
                <PlusCircle className="w-5 h-5" />
                Add Skill
              </Button>
            </div>
          </div>

          {/* Skill Badges */}
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Added Skills</h3>
            <div className="flex flex-wrap gap-2">
              {fields.map((field, index) => (
                <Badge
                  key={field.id}
                  variant="outline"
                  className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group flex items-center"
                >
                  {/* Hidden Inputs to keep data registered */}
                  <input
                  autoComplete="nope"
                    type="hidden"
                    {...form.register(`skills.${index}.name`)}
                    defaultValue={field.name}
                  />
                  <input
                  autoComplete="nope"
                    type="hidden"
                    {...form.register(`skills.${index}.level`)}
                    defaultValue={field.level}
                  />

                  <span className="group-hover:scale-110 transition-transform inline-block mr-2">
                    {field.name}
                  </span>
                  <span className="ml-1 text-xs text-blue-500">
                    {field.level}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="ml-2 p-0 h-4 w-4 hover:bg-red-100"
                    onClick={() => remove(index)}
                  >
                    <X className="w-3 h-3 text-destructive" />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-full"
            >
              <X className="w-5 h-5 mr-2" /> Cancel
            </Button>
            <Button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2 transition-colors"
            >
              Save Changes
            </Button>
          </div>
        </form>
        {form.formState.errors.skills?.message && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.skills.message}
          </p>
        )}
      </FormProvider>
    </DialogWrapper>
  );
}

// import React, { useState } from "react";
// import * as z from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm, useFieldArray } from "react-hook-form";
// import { Tags, PlusCircle, X } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { DialogWrapper } from "@/components/ui/dialog-wrapper";
// import { Form, FormLabel } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { EditSkillsDialogProps } from "@/types/user";
// import { useDispatch } from "react-redux";
// import { useAppSelector } from "@/store/store";
// import { selectUser } from "@/store/slices/profileSlice";

// // Predefined Skill Levels
// const SKILL_LEVELS = [
//   "Beginner",
//   "Intermediate",
//   "Advanced",
//   "Expert",
// ] as const;

// // Skill level type for better type safety
// type SkillLevel = (typeof SKILL_LEVELS)[number];

// // Validation Schema
// const skillSchema = z.object({
//   skills: z
//     .array(
//       z.object({
//         name: z.string().min(2, "Skill name must be at least 2 characters"),
//         level: z.enum(SKILL_LEVELS),
//       })
//     )
//     .min(1, "At least one skill is required"),
// });

// // Type for Skills Form Data
// type SkillFormData = z.infer<typeof skillSchema>;

// export function EditSkillsDialog({
//   open,
//   onOpenChange,
// }: EditSkillsDialogProps) {
//   const dispatch = useDispatch();
//   const { profile } = useAppSelector(selectUser);
//   const initialSkills = profile?.professionalDetails?.professionalSkills;

//   // State for managing new skill input
//   const [newSkillName, setNewSkillName] = useState("");
//   const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>(
//     SKILL_LEVELS[0]
//   );

//   // Initialize form with initial skills or empty array
//   const form = useForm<SkillFormData>({
//     resolver: zodResolver(skillSchema),
//     defaultValues: {
//       skills: initialSkills?.length > 0 ? initialSkills : [],
//     },
//   });

//   // Field array for dynamic skills management
//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "skills",
//   });

//   // Form submission handler
//   const onSubmit = (data: SkillFormData) => {
//     // onSave(data.skills);
//     const payload: any = {
//       professionalSkills: data.skills.map((skill: any) => ({
//         skillName: skill.name,
//         skillLevel: skill.level,
//       })),
//     };
//     // onSave(payload);
//     // dispatch(updateProfessionalSkills(payload));
//     onOpenChange(false);
//   };

//   // Handler for adding a new skill
//   const handleAddSkill = () => {
//     if (newSkillName.trim()) {
//       // Check for duplicate skills
//       const isDuplicate = fields.some(
//         (skill) =>
//           skill.name.toLowerCase() === newSkillName.trim().toLowerCase()
//       );

//       if (!isDuplicate) {
//         append({
//           name: newSkillName.trim(),
//           level: newSkillLevel,
//         });
//         setNewSkillName("");
//         setNewSkillLevel(SKILL_LEVELS[0]);
//       }
//     }
//   };

//   // Handler for key press in skill input
//   const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       handleAddSkill();
//     }
//   };

//   return (
//     <DialogWrapper
//       open={open}
//       onOpenChange={onOpenChange}
//       title="Edit Skills"
//       description="Manage your professional skills"
//       icon={<Tags className="w-6 h-6 text-primary" />}
//     >
//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//           {/* New Skill Input Section */}
//           <div className="flex space-x-4">
//             <div className="flex-grow">
//               <FormLabel>Skill Name</FormLabel>
//               <Input
//                 placeholder="Enter skill (e.g., React, Python)"
//                 value={newSkillName}
//                 onChange={(e) => setNewSkillName(e.target.value)}
//                 onKeyDown={handleKeyPress}
//                 className="rounded-full border-2 border-gray-300 focus:border-blue-500 transition-colors"
//               />
//             </div>

//             <div>
//               <FormLabel>Skill Level</FormLabel>
//               <Select
//                 value={newSkillLevel}
//                 onValueChange={(value: SkillLevel) => setNewSkillLevel(value)}
//               >
//                 <SelectTrigger className="w-[180px] rounded-full">
//                   <SelectValue placeholder="Select Level" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {SKILL_LEVELS.map((level) => (
//                     <SelectItem key={level} value={level}>
//                       {level}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="flex items-end">
//               <Button
//                 type="button"
//                 onClick={handleAddSkill}
//                 className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-2 transition-colors"
//               >
//                 <PlusCircle className="w-5 h-5" />
//                 Add Skill
//               </Button>
//             </div>
//           </div>

//           {/* Added Skills Badge List */}
//           <div className="mt-4">
//             <h3 className="text-sm font-medium mb-2">Added Skills</h3>
//             <div className="flex flex-wrap gap-2">
//               {/* {fields.map((skill, index) => (
//                 <Badge
//                   key={skill.id}
//                   variant="outline"
//                   className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group flex items-center"
//                 >
//                   <span className="group-hover:scale-110 transition-transform inline-block mr-2">
//                     {skill.name}
//                   </span>
//                   <span className="ml-1 text-xs text-blue-500">
//                     {skill.level}
//                   </span>
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     className="ml-2 p-0 h-4 w-4 hover:bg-red-100"
//                     onClick={() => remove(index)}
//                   >
//                     <X className="w-3 h-3 text-destructive" />
//                   </Button>
//                 </Badge>
//               ))} */}
//               {fields.map((field, index) => (
//                 <Badge
//                   key={field.id}
//                   variant="outline"
//                   className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group flex items-center"
//                 >
//                   {/* This ensures values are submitted */}
//                   <input
//                     type="hidden"
//                     {...form.register(`skills.${index}.name`)}
//                     value={field.name}
//                   />
//                   <input
//                     type="hidden"
//                     {...form.register(`skills.${index}.level`)}
//                     value={field.level}
//                   />

//                   <span className="group-hover:scale-110 transition-transform inline-block mr-2">
//                     {field.name}
//                   </span>
//                   <span className="ml-1 text-xs text-blue-500">
//                     {field.level}
//                   </span>
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     className="ml-2 p-0 h-4 w-4 hover:bg-red-100"
//                     onClick={() => remove(index)}
//                   >
//                     <X className="w-3 h-3 text-destructive" />
//                   </Button>
//                 </Badge>
//               ))}
//             </div>
//           </div>

//           <div className="flex justify-end gap-4 mt-4">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => onOpenChange(false)}
//               className="rounded-full"
//             >
//               <X className="w-5 h-5 mr-2" /> Cancel
//             </Button>
//             <Button
//               type="submit"
//               className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2 transition-colors"
//             >
//               Save Changes
//             </Button>
//           </div>
//         </form>
//       </Form>
//     </DialogWrapper>
//   );
// }
// import React, { useState, useEffect } from "react";
// import * as z from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm, useFieldArray } from "react-hook-form";
// import { Tags, PlusCircle, X } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { DialogWrapper } from "@/components/ui/dialog-wrapper";
// import { Form, FormLabel } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { EditSkillsDialogProps } from "@/types/user";
// import { useDispatch } from "react-redux";
// import { useAppSelector } from "@/store/store";
// import { selectUser } from "@/store/slices/profileSlice";

// // Predefined Skill Levels
// const SKILL_LEVELS = [
//   "Beginner",
//   "Intermediate",
//   "Advanced",
//   "Expert",
// ] as const;

// type SkillLevel = (typeof SKILL_LEVELS)[number];

// // Validation Schema
// const skillSchema = z.object({
//   skills: z
//     .array(
//       z.object({
//         name: z.string().min(2, "Skill name must be at least 2 characters"),
//         level: z.enum(SKILL_LEVELS),
//       })
//     )
//     .min(1, "At least one skill is required"),
// });

// // Form Data Type
// type SkillFormData = z.infer<typeof skillSchema>;

// export function EditSkillsDialog({
//   open,
//   onOpenChange,
// }: EditSkillsDialogProps) {
//   const { profile } = useAppSelector(selectUser);
//   const initialSkills = profile?.professionalDetails?.professionalSkills;
//   const dispatch = useDispatch();

//   const [newSkillName, setNewSkillName] = useState("");
//   const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>(
//     SKILL_LEVELS[0]
//   );

//   const form = useForm<SkillFormData>({
//     resolver: zodResolver(skillSchema),
//     defaultValues: {
//       skills: [],
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control: form.control,
//     name: "skills",
//   });

//   // useEffect(() => {
//   //   const initialSkills = profile?.professionalDetails?.professionalSkills;
//   //   if (initialSkills && initialSkills.length > 0) {
//   //     form.reset({ skills: initialSkills });
//   //   }
//   // }, [profile, form]);

//   const onSubmit = (data: SkillFormData) => {
//     const payload = {
//       professionalSkills: data.skills.map((skill) => ({
//         skillName: skill.name,
//         skillLevel: skill.level,
//       })),
//     };
//     // onSave(payload);
//     onOpenChange(false);
//   };

//   const handleAddSkill = () => {
//     if (newSkillName.trim()) {
//       const isDuplicate = fields.some(
//         (skill) =>
//           skill.name.toLowerCase() === newSkillName.trim().toLowerCase()
//       );

//       if (!isDuplicate) {
//         append({
//           name: newSkillName.trim(),
//           level: newSkillLevel,
//         });
//         setNewSkillName("");
//         setNewSkillLevel(SKILL_LEVELS[0]);
//       }
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       handleAddSkill();
//     }
//   };

//   return (
//     <DialogWrapper
//       open={open}
//       onOpenChange={onOpenChange}
//       title="Edit Skills"
//       description="Manage your professional skills"
//       icon={<Tags className="w-6 h-6 text-primary" />}
//     >
//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//           {/* Skill Input Section */}
//           <div className="flex space-x-4">
//             <div className="flex-grow">
//               <FormLabel>Skill Name</FormLabel>
//               <Input
//                 placeholder="Enter skill (e.g., React, Python)"
//                 value={newSkillName}
//                 onChange={(e) => setNewSkillName(e.target.value)}
//                 onKeyDown={handleKeyPress}
//                 className="rounded-full border-2 border-gray-300 focus:border-blue-500 transition-colors"
//               />
//             </div>

//             <div>
//               <FormLabel>Skill Level</FormLabel>
//               <Select
//                 value={newSkillLevel}
//                 onValueChange={(value: SkillLevel) => setNewSkillLevel(value)}
//               >
//                 <SelectTrigger className="w-[180px] rounded-full">
//                   <SelectValue placeholder="Select Level" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {SKILL_LEVELS.map((level) => (
//                     <SelectItem key={level} value={level}>
//                       {level}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="flex items-end">
//               <Button
//                 type="button"
//                 onClick={handleAddSkill}
//                 className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-2 transition-colors"
//               >
//                 <PlusCircle className="w-5 h-5" />
//                 Add Skill
//               </Button>
//             </div>
//           </div>

//           {/* Skills List */}
//           <div className="mt-4">
//             <h3 className="text-sm font-medium mb-2">Added Skills</h3>
//             <div className="flex flex-wrap gap-2">
//               {fields.map((skill, index) => (
//                 <Badge
//                   key={skill.id}
//                   variant="outline"
//                   className="border-blue-500 text-blue-500 hover:bg-blue-50 transition-colors font-medium px-3 py-1 rounded-full text-xs group flex items-center"
//                 >
//                   <span className="group-hover:scale-110 transition-transform inline-block mr-2">
//                     {skill.name}
//                   </span>
//                   <span className="ml-1 text-xs text-blue-500">
//                     {skill.level}
//                   </span>
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="icon"
//                     className="ml-2 p-0 h-4 w-4 hover:bg-red-100"
//                     onClick={() => remove(index)}
//                   >
//                     <X className="w-3 h-3 text-destructive" />
//                   </Button>
//                 </Badge>
//               ))}
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-end gap-4 mt-4">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => onOpenChange(false)}
//               className="rounded-full"
//             >
//               <X className="w-5 h-5 mr-2" /> Cancel
//             </Button>
//             <Button
//               type="submit"
//               className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2 transition-colors"
//             >
//               Save Changes
//             </Button>
//           </div>
//         </form>
//       </Form>
//     </DialogWrapper>
//   );
// }
