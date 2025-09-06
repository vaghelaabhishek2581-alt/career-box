import { useState } from "react";
import {
  GraduationCap,
  Building2,
  Calendar,
  MapPin,
  BookOpen,
  School,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { AddEducationDialogProps } from "@/types/user";
import { useAppDispatch } from "@/store/store";
import {
  addEducationDetail,
  updateEducationDetail,
} from "@/store/slices/profileSlice";

// Comprehensive Education Level Options
const COURSE_LEVEL_OPTIONS = [
  "Primary School",
  "Secondary (10th)",
  "Higher Secondary (12th)",
  "Diploma",
  "Certificate",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctorate (PhD)",
  "Professional Degree",
  "Other",
];

export function AddEducationDialog({
  open,
  onOpenChange,
  title = "Add Education Details",
  initialData = {
    _id: "",
    courseLevel: "",
    courseName: "",
    fieldOfStudy: "",
    institution: "",
    examBoard: "",
    passingYear: "",
    isCurrently: false,
  },
}: AddEducationDialogProps) {
  const [courseLevel, setCourseLevel] = useState(initialData.courseLevel || "");
  const [courseName, setCourseName] = useState(initialData.courseName || "");
  const [specialization, setSpecialization] = useState(
    initialData.fieldOfStudy || ""
  );
  const [institution, setInstitution] = useState(initialData.institution || "");
  const [examBoard, setExamBoard] = useState(initialData.examBoard || "");
  const [passingYear, setPassingYear] = useState(initialData.passingYear || "");
  const [isCurrently, setIsCurrently] = useState(
    initialData.isCurrently || false
  );
  const dispatch = useAppDispatch();
  const handleSave = () => {
    const educationData = {
      degree: courseLevel + (courseName ? ` in ${courseName}` : ""),
      courseLevel: courseLevel,
      courseName: courseName,
      fieldOfStudy: specialization,
      institution: institution,
      examBoard: examBoard,
      passingYear: isCurrently ? "Present" : passingYear,
      grade: null,
      logo: "/placeholder.svg",
    };
    if (initialData?._id) {
      dispatch(
        updateEducationDetail({ id: initialData._id, data: educationData })
      );
    } else {
      dispatch(addEducationDetail({ data: educationData }));
    }
    //
    // onSave(educationData);
    onOpenChange(false);
  };

  // Validate form before saving
  const isFormValid =
    courseLevel.trim() !== "" &&
    courseName.trim() !== "" &&
    institution.trim() !== "" &&
    examBoard.trim() !== "" &&
    (passingYear.toString()?.trim() !== "" || isCurrently);

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description="Share your comprehensive academic journey and achievements"
      icon={<GraduationCap />}
      onSave={handleSave}
      saveButtonText="Save Education"
      saveButtonDisabled={!isFormValid}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {/* Course Level / Degree */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <BookOpen className="mr-2 w-4 h-4 text-blue-500" />
            Course Level / Degree *
          </Label>
          <Select value={courseLevel} onValueChange={setCourseLevel} required>
            <SelectTrigger
              className="
                rounded-xl 
                border-2 
                border-blue-100/50 
                dark:border-gray-700/50 
                focus:border-blue-300 
                dark:focus:border-blue-600 
                transition-all
                hover:shadow-sm
              "
            >
              <SelectValue placeholder="Select Course Level" />
            </SelectTrigger>
            <SelectContent>
              {COURSE_LEVEL_OPTIONS.map((level) => (
                <SelectItem
                  key={level}
                  value={level}
                  className="
                    hover:bg-blue-50 
                    dark:hover:bg-gray-700 
                    transition-colors
                    rounded-lg
                  "
                >
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Course Name / Branch / Stream */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <School className="mr-2 w-4 h-4 text-green-500" />
            Course Name / Branch / Stream *
          </Label>
          <Input
            autoComplete="nope"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="Enter Course Name / Branch"
            className="
              rounded-xl 
              border-2 
              border-green-100/50 
              dark:border-gray-700/50 
              focus:border-green-300 
              dark:focus:border-green-600 
              transition-all
              hover:shadow-sm
            "
          />
        </div>

        {/* Specialization / Field of Study */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <MapPin className="mr-2 w-4 h-4 text-purple-500" />
            Specialization / Field of Study
          </Label>
          <Input
            autoComplete="nope"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            placeholder="Enter Specialization"
            className="
              rounded-xl 
              border-2 
              border-purple-100/50 
              dark:border-gray-700/50 
              focus:border-purple-300 
              dark:focus:border-purple-600 
              transition-all
              hover:shadow-sm
            "
          />
        </div>

        {/* School / College / Institute */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Building2 className="mr-2 w-4 h-4 text-teal-500" />
            School / College / Institute
          </Label>
          <Input
            autoComplete="nope"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="Enter Institution Name"
            className="
              rounded-xl 
              border-2 
              border-teal-100/50 
              dark:border-gray-700/50 
              focus:border-teal-300 
              dark:focus:border-teal-600 
              transition-all
              hover:shadow-sm
            "
          />
        </div>

        {/* Exam Board / University */}
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <GraduationCap className="mr-2 w-4 h-4 text-orange-500" />
            Exam Board / University *
          </Label>
          <Input
            autoComplete="nope"
            value={examBoard}
            onChange={(e) => setExamBoard(e.target.value)}
            placeholder="Enter Exam Board / University"
            className="
              rounded-xl 
              border-2 
              border-orange-100/50 
              dark:border-gray-700/50 
              focus:border-orange-300 
              dark:focus:border-orange-600 
              transition-all
              hover:shadow-sm
            "
          />
        </div>

        {/* Date Range */}
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 space-y-2">
              <Label className="flex items-center text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 w-4 h-4 text-pink-500" />
                Passing Year
              </Label>
              <Input
                autoComplete="nope"
                type="number"
                min="1900"
                max="2099"
                value={isCurrently ? "" : passingYear}
                onChange={(e) => setPassingYear(e.target.value)}
                disabled={isCurrently}
                placeholder={isCurrently ? "Present" : "Enter End Year"}
                className="
                  rounded-xl 
                  border-2 
                  border-pink-100/50 
                  dark:border-gray-700/50 
                  focus:border-pink-300 
                  dark:focus:border-pink-600 
                  transition-all
                  disabled:opacity-50
                  hover:shadow-sm
                "
              />
            </div>
          </div>

          {/* Currently Studying Toggle */}
          <div
            className="
              flex 
              items-center 
              justify-between 
              bg-blue-50/50 
              dark:bg-gray-700/30 
              p-3 
              rounded-xl
              hover:bg-blue-100/50
              dark:hover:bg-gray-700/40
              transition-colors
            "
          >
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Currently Studying
              </span>
            </div>
            <Switch
              checked={isCurrently}
              onCheckedChange={setIsCurrently}
              className="
                data-[state=checked]:bg-blue-500 
                data-[state=unchecked]:bg-gray-200
                transition-colors
              "
            />
          </div>
        </div>
      </div>
    </DialogWrapper>
  );
}
