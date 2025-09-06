import React, { useEffect, useState } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { Globe, PlusCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { Form, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EditLanguagesDialogProps, Language } from "@/types/user";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { updateLanguage } from "@/store/slices/profileSlice";

// Predefined Language Proficiency Levels
const LANGUAGE_LEVELS = [
  "Beginner",
  "Conversational",
  "Intermediate",
  "Fluent",
  "Native",
] as const;

// Language level type for better type safety
type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];

// Predefined Language Options
const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Mandarin",
  "Arabic",
  "Hindi",
  "Portuguese",
  "Russian",
  "Japanese",
  "Other",
] as const;

// Validation Schema
const languageSchema = z.object({
  languages: z
    .array(
      z.object({
        name: z
          .enum(LANGUAGES)
          .or(z.string().min(2, "Language name must be at least 2 characters")),
        level: z.enum(LANGUAGE_LEVELS),
      })
    )
    .min(1, "At least one language is required"),
});

// Type for Languages Form Data
type LanguageFormData = z.infer<typeof languageSchema>;

export function EditLanguagesDialog({
  open,
  onOpenChange,
}: EditLanguagesDialogProps) {
  const user = useAppSelector((state) => state.profile.profile);
  const [languages, setLanguages] = useState<Language[]>([]);
  useEffect(() => {
    setLanguages(user?.perferLanguages);
  }, [user]);
  // State for managing new language input
  const [newLanguageName, setNewLanguageName] = useState("");
  const [newLanguageLevel, setNewLanguageLevel] = useState<LanguageLevel>(
    LANGUAGE_LEVELS[0]
  );

  const form = useForm<LanguageFormData>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      languages: user?.perferLanguages,
    },
  });
  const { reset } = form;

  useEffect(() => {
    if (user?.perferLanguages) {
      reset({
        languages: user.perferLanguages,
      });
    }
  }, [user, reset]);
  const dispatch = useAppDispatch();
  // Field array for dynamic languages management
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "languages",
  });

  // Form submission handler
  const onSubmit = (data: LanguageFormData) => {
    dispatch(updateLanguage(data.languages));
    onOpenChange(false);
  };

  // Handler for adding a new language
  const handleAddLanguage = () => {
    if (newLanguageName.trim()) {
      // Check for duplicate languages
      const isDuplicate = fields.some(
        (language) =>
          language.name.toLowerCase() === newLanguageName.trim().toLowerCase()
      );

      if (!isDuplicate) {
        append({
          name: newLanguageName.trim(),
          level: newLanguageLevel,
        });
        setNewLanguageName("");
        setNewLanguageLevel(LANGUAGE_LEVELS[0]);
      }
    }
  };

  // Handler for key press in language input
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddLanguage();
    }
  };

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Edit Languages"
      description="Showcase your language proficiencies"
      icon={<Globe className="w-6 h-6 text-primary" />}
    >
      <Form {...form}>
        <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* New Language Input Section */}
          <div className="flex space-x-4">
            <div className="flex-grow">
              <FormLabel>Language Name</FormLabel>
              <Input
                placeholder="Enter language (e.g., Spanish, Mandarin)"
                value={newLanguageName}
                onChange={(e) => setNewLanguageName(e.target.value)}
                onKeyDown={handleKeyPress}
                className="rounded-full border-2 border-gray-300 focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <FormLabel>Proficiency Level</FormLabel>
              <Select
                value={newLanguageLevel}
                onValueChange={(value: LanguageLevel) =>
                  setNewLanguageLevel(value)
                }
              >
                <SelectTrigger className="w-[180px] rounded-full">
                  <SelectValue placeholder="Select Level" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGE_LEVELS.map((level) => (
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
                onClick={handleAddLanguage}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full px-4 py-2 transition-colors"
              >
                <PlusCircle className="w-5 h-5" />
                Add Language
              </Button>
            </div>
          </div>

          {/* Added Languages Badge List */}
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Added Languages</h3>
            <div className="flex flex-wrap gap-2">
              {fields.map((language, index) => (
                <div
                  key={language.id}
                  className="bg-gray-50 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-purple-50 transition-colors group"
                >
                  <span className="font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                    {language.name}
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-xs"
                  >
                    {language.level}
                  </Badge>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="ml-2 p-0 h-4 w-4 hover:bg-red-100"
                    onClick={() => remove(index)}
                  >
                    <X className="w-3 h-3 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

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
      </Form>
    </DialogWrapper>
  );
}
