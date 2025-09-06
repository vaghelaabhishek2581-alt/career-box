// import React, { useState } from "react";
// import { Briefcase, MapPin, BookOpen, Clock, X, Calendar } from "lucide-react";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Switch } from "@/components/ui/switch";
// import { DialogWrapper } from "@/components/ui/dialog-wrapper";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { AddExperienceDialogProps, Experience, Position } from "@/types/user";
// import { randomUUID } from "crypto";
// import { v4 as uuidv4 } from "uuid";

// const workTypes = [
//   {
//     value: "Full-time",
//     label: "Full-time 💼",
//     color: "bg-blue-50 text-blue-700",
//   },
//   {
//     value: "Part-time",
//     label: "Part-time ⏰",
//     color: "bg-green-50 text-green-700",
//   },
//   {
//     value: "Contract",
//     label: "Contract 📝",
//     color: "bg-purple-50 text-purple-700",
//   },
//   {
//     value: "Freelance",
//     label: "Freelance 🚀",
//     color: "bg-orange-50 text-orange-700",
//   },
//   {
//     value: "Internship",
//     label: "Internship 🎓",
//     color: "bg-teal-50 text-teal-700",
//   },
// ];

// const locationTypes = [
//   { value: "On-site", label: "On-site 🏢", color: "bg-blue-50 text-blue-700" },
//   { value: "Remote", label: "Remote 🌐", color: "bg-green-50 text-green-700" },
//   {
//     value: "Hybrid",
//     label: "Hybrid 🔀",
//     color: "bg-purple-50 text-purple-700",
//   },
// ];

// export function AddExperienceDialog({
//   open,
//   onOpenChange,
//   initialData = {
//     id: "",
//     company: "",
//     logo: "/images/placeholder-company.svg",
//     duration: "",
//     positions: [
//       {
//         id: "",
//         title: "",
//         type: "",
//         startDate: "",
//         endDate: "",
//         location: "",
//         locationType: "",
//         description: "",
//         skills: [],
//       },
//     ],
//   },
//   onSave,
//   mode = "experience",
// }: AddExperienceDialogProps) {
//   const isPositionMode = mode === "position";
//   const initialPosition = isPositionMode
//     ? (initialData as Position)
//     : (initialData as Experience)?.positions?.[0] ?? {
//         id: "",
//         title: "",
//         type: "",
//         startDate: "",
//         endDate: "",
//         location: "",
//         locationType: "",
//         description: "",
//         skills: [],
//       };

//   const [company, setCompany] = useState(
//     isPositionMode ? "" : (initialData as Experience)?.company ?? ""
//   );
//   const [logo, setLogo] = useState(
//     isPositionMode
//       ? ""
//       : (initialData as Experience)?.logo ?? "/images/placeholder-company.svg"
//   );
//   const [positions, setPositions] = useState<Position[]>(
//     isPositionMode
//       ? [initialPosition]
//       : (initialData as Experience)?.positions ?? []
//   );
//   const [currentSkill, setCurrentSkill] = useState("");

//   // Utility function to format month and year
//   const formatMonthYear = (dateString: string): string => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     return date.toLocaleString("default", { month: "short", year: "numeric" });
//   };

//   // Utility function to convert month-year to ISO format
//   const convertToISOMonth = (monthYear: string): string => {
//     if (!monthYear) return "";
//     return `${monthYear}-01`;
//   };

//   // Calculate total duration for the company
//   const calculateTotalDuration = (): string => {
//     if (positions.length === 0) return "";

//     const sortedPositions = [...positions].sort(
//       (a, b) =>
//         new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
//     );

//     const earliestStart = sortedPositions[0].startDate
//       ? formatMonthYear(sortedPositions[0].startDate)
//       : "";

//     const lastPosition = sortedPositions[sortedPositions.length - 1];
//     const lastEndDate = lastPosition.endDate;
//     const latestEnd = lastEndDate ? formatMonthYear(lastEndDate) : "Present";

//     return `${earliestStart} - ${latestEnd}`;
//   };

//   const updatePosition = (index: number, updates: Partial<Position>) => {
//     const newPositions = [...positions];
//     newPositions[index] = { ...newPositions[index], ...updates };
//     setPositions(newPositions);
//   };

//   const removePosition = (index: number) => {
//     const newPositions = positions.filter((_, i) => i !== index);
//     setPositions(newPositions);
//   };

//   const addSkill = (index: number) => {
//     if (currentSkill.trim()) {
//       const newPositions = [...positions];
//       newPositions[index].skills = [
//         ...(newPositions[index].skills ?? []),
//         currentSkill.trim(),
//       ];
//       setPositions(newPositions);
//       setCurrentSkill("");
//     }
//   };

//   const removeSkill = (positionIndex: number, skillIndex: number) => {
//     const newPositions = [...positions];
//     newPositions[positionIndex].skills?.splice(skillIndex, 1);
//     setPositions(newPositions);
//   };

//   const handleSave = () => {
//     if (isPositionMode) {
//       const position = {
//         ...positions[0],
//         id: uuidv4(),
//       };
//       onSave(position);
//     } else {
//       const experienceWithId: Experience = {
//         id: uuidv4(),
//         company,
//         logo: logo || "/images/placeholder-company.svg",
//         duration: calculateTotalDuration(),
//         positions: positions.map((pos) => ({
//           ...pos,
//           id: uuidv4(),
//         })),
//       };
//       onSave(experienceWithId);
//     }
//     onOpenChange(false);
//   };

//   // Validate form before saving
//   const isFormValid =
//     (isPositionMode ? true : company.trim() !== "") &&
//     positions.every(
//       (position) =>
//         position.title.trim() !== "" &&
//         position.type.trim() !== "" &&
//         position.location.trim() !== "" &&
//         (position.startDate.trim() !== "" || position.isCurrentRole)
//     );

//   return (
//     <DialogWrapper
//       open={open}
//       onOpenChange={onOpenChange}
//       title={
//         isPositionMode
//           ? "Add Position"
//           : initialData.id
//           ? "Edit Work Experience"
//           : "Add Work Experience"
//       }
//       description={
//         isPositionMode
//           ? "Share details about your position"
//           : "Share details about your professional journey and achievements"
//       }
//       icon={<Briefcase />}
//       onSave={handleSave}
//       saveButtonText={
//         isPositionMode
//           ? "Save Position"
//           : initialData.id
//           ? "Update Experience"
//           : "Save Experience"
//       }
//       saveButtonDisabled={!isFormValid}
//       variant="default"
//       className="rounded-3xl overflow-hidden"
//     >
//       <div className="space-y-6">
//         {/* Company Details */}
//         {!isPositionMode && (
//           <div className="space-y-2">
//             <Label className="flex items-center text-gray-700 dark:text-gray-300">
//               <MapPin className="mr-2 w-4 h-4 text-blue-500" />
//               Company Name
//             </Label>
//             <Input
//               value={company}
//               onChange={(e) => setCompany(e.target.value)}
//               placeholder="Enter Company Name"
//               className="
//                 rounded-xl
//                 border-2
//                 border-blue-100/50
//                 dark:border-gray-700/50
//                 focus:border-blue-300
//                 dark:focus:border-blue-600
//                 transition-all
//                 hover:shadow-sm
//               "
//             />
//           </div>
//         )}

//         {positions.map((position, positionIndex) => (
//           <div
//             key={positionIndex}
//             className="space-y-6 relative bg-gray-50/50 dark:bg-gray-800/30 p-6 rounded-2xl"
//           >
//             {positions.length > 1 && (
//               <button
//                 type="button"
//                 onClick={() => removePosition(positionIndex)}
//                 className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             )}

//             {/* Job Title */}
//             <div className="space-y-2">
//               <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                 <Briefcase className="mr-2 w-4 h-4 text-purple-500" />
//                 Job Title
//               </Label>
//               <Input
//                 value={position.title}
//                 onChange={(e) =>
//                   updatePosition(positionIndex, { title: e.target.value })
//                 }
//                 placeholder="Enter Job Title"
//                 className="rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm"
//               />
//             </div>

//             {/* Employment Type */}
//             <div className="space-y-2">
//               <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                 <Clock className="mr-2 w-4 h-4 text-indigo-500" />
//                 Employment Type
//               </Label>
//               <Select
//                 value={position.type}
//                 onValueChange={(value) =>
//                   updatePosition(positionIndex, { type: value })
//                 }
//               >
//                 <SelectTrigger className="w-full rounded-xl border-2 border-indigo-100/50 dark:border-gray-700/50 focus:border-indigo-300">
//                   <SelectValue placeholder="Select employment type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {workTypes.map((type) => (
//                     <SelectItem
//                       key={type.value}
//                       value={type.value}
//                       className={`${type.color} rounded-lg my-1`}
//                     >
//                       {type.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Date Range */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                     <Calendar className="mr-2 w-4 h-4 text-green-500" />
//                     Start Date
//                   </Label>
//                   <Input
//                     type="month"
//                     value={position.startDate}
//                     onChange={(e) => {
//                       const isoDate = e.target.value;
//                       updatePosition(positionIndex, { startDate: isoDate });
//                     }}
//                     className="w-full rounded-xl border-2 border-green-100/50 dark:border-gray-700/50 focus:border-green-300 dark:focus:border-green-600 transition-all hover:shadow-sm"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                     <Calendar className="mr-2 w-4 h-4 text-red-500" />
//                     End Date
//                   </Label>
//                   <Input
//                     type="month"
//                     value={position.endDate}
//                     onChange={(e) => {
//                       const isoDate = e.target.value;
//                       updatePosition(positionIndex, {
//                         endDate: isoDate,
//                         isCurrentRole: false,
//                       });
//                     }}
//                     disabled={position.isCurrentRole}
//                     className="w-full rounded-xl border-2 border-red-100/50 dark:border-gray-700/50 focus:border-red-300 dark:focus:border-red-600 transition-all hover:shadow-sm"
//                   />
//                 </div>
//               </div>

//               {/* Current Role Switch */}
//               <div className="flex items-center justify-between bg-blue-50/50 dark:bg-gray-700/30 p-3 rounded-xl hover:bg-blue-100/50 dark:hover:bg-gray-700/40 transition-colors">
//                 <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                   <Clock className="mr-2 w-4 h-4 text-blue-500" />
//                   Current Role
//                 </Label>
//                 <Switch
//                   checked={position.isCurrentRole}
//                   onCheckedChange={(checked) =>
//                     updatePosition(positionIndex, {
//                       isCurrentRole: checked,
//                       endDate: checked ? "" : position.endDate,
//                     })
//                   }
//                   className="data-[state=checked]:bg-blue-500"
//                 />
//               </div>
//             </div>

//             {/* Location */}
//             <div className="space-y-4">
//               <div className="space-y-2">
//                 <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                   <MapPin className="mr-2 w-4 h-4 text-orange-500" />
//                   Location
//                 </Label>
//                 <Input
//                   value={position.location}
//                   onChange={(e) =>
//                     updatePosition(positionIndex, { location: e.target.value })
//                   }
//                   placeholder="City, Country"
//                   className="rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                   <Clock className="mr-2 w-4 h-4 text-teal-500" />
//                   Location Type
//                 </Label>
//                 <Select
//                   value={position.locationType}
//                   onValueChange={(value) =>
//                     updatePosition(positionIndex, { locationType: value })
//                   }
//                 >
//                   <SelectTrigger className="w-full rounded-xl border-2 border-teal-100/50 dark:border-gray-700/50 focus:border-teal-300">
//                     <SelectValue placeholder="Select location type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {locationTypes.map((type) => (
//                       <SelectItem
//                         key={type.value}
//                         value={type.value}
//                         className={`${type.color} rounded-lg my-1`}
//                       >
//                         {type.label}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             {/* Description */}
//             <div className="space-y-2">
//               <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                 <BookOpen className="mr-2 w-4 h-4 text-blue-500" />
//                 Job Description
//               </Label>
//               <textarea
//                 value={position.description}
//                 onChange={(e) =>
//                   updatePosition(positionIndex, { description: e.target.value })
//                 }
//                 placeholder="Describe your role and key responsibilities"
//                 className="w-full min-h-[100px] rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm p-3"
//               />
//             </div>

//             {/* Skills */}
//             <div className="space-y-2">
//               <Label className="flex items-center text-gray-700 dark:text-gray-300">
//                 <Clock className="mr-2 w-4 h-4 text-green-500" />
//                 Skills Used
//               </Label>
//               <div className="flex items-center gap-2">
//                 <Input
//                   value={currentSkill}
//                   onChange={(e) => setCurrentSkill(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter") {
//                       e.preventDefault();
//                       addSkill(positionIndex);
//                     }
//                   }}
//                   placeholder="Add a skill"
//                   className="flex-grow rounded-xl border-2 border-green-100/50 dark:border-gray-700/50 focus:border-green-300 dark:focus:border-green-600 transition-all hover:shadow-sm"
//                 />
//                 <Button
//                   type="button"
//                   onClick={() => addSkill(positionIndex)}
//                   className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-colors"
//                 >
//                   Add
//                 </Button>
//               </div>

//               <div className="flex flex-wrap gap-2 mt-2">
//                 {position.skills?.map((skill, skillIndex) => (
//                   <Badge
//                     key={skillIndex}
//                     variant="secondary"
//                     className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm flex items-center gap-2"
//                   >
//                     {skill}
//                     <X
//                       className="h-3 w-3 cursor-pointer hover:text-red-500 transition-colors"
//                       onClick={() => removeSkill(positionIndex, skillIndex)}
//                     />
//                   </Badge>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Add Position Button */}
//         {!isPositionMode && (
//           <Button
//             type="button"
//             onClick={() =>
//               setPositions([
//                 ...positions,
//                 {
//                   id: "",
//                   title: "",
//                   type: "",
//                   startDate: "",
//                   endDate: "",
//                   location: "",
//                   locationType: "",
//                   description: "",
//                   skills: [],
//                 },
//               ])
//             }
//             className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl py-2 transition-colors"
//           >
//             Add Another Position
//           </Button>
//         )}
//       </div>
//     </DialogWrapper>
//   );
// }
import React, { useState, useEffect } from "react";
import { Briefcase, MapPin, BookOpen, Clock, X, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AddExperienceDialogProps, Experience, Position } from "@/types/user";
import { addWorkExperience } from "@/store/slices/profileSlice";
import { useAppDispatch } from "@/store/store";
// import { ObjectId } from "mongodb";

// Create new Mongo-style ObjectId

const workTypes = [
  {
    value: "Full-time",
    label: "Full-time 💼",
    color: "bg-blue-50 text-blue-700",
  },
  {
    value: "Part-time",
    label: "Part-time ⏰",
    color: "bg-green-50 text-green-700",
  },
  {
    value: "Contract",
    label: "Contract 📝",
    color: "bg-purple-50 text-purple-700",
  },
  {
    value: "Freelance",
    label: "Freelance 🚀",
    color: "bg-orange-50 text-orange-700",
  },
  {
    value: "Internship",
    label: "Internship 🎓",
    color: "bg-teal-50 text-teal-700",
  },
];

const locationTypes = [
  { value: "On-site", label: "On-site 🏢", color: "bg-blue-50 text-blue-700" },
  { value: "Remote", label: "Remote 🌐", color: "bg-green-50 text-green-700" },
  {
    value: "Hybrid",
    label: "Hybrid 🔀",
    color: "bg-purple-50 text-purple-700",
  },
];

export function AddExperienceDialog({
  open,
  onOpenChange,
  initialData,
  onSave,
  mode = "experience",
}: AddExperienceDialogProps) {
  const isPositionMode = mode === "position";
  const dispatch = useAppDispatch();
  const initialPosition = !isPositionMode
    ? {
        _id: "",
        company: "",
        logo: "/images/placeholder-company.svg",
        duration: "",
        positions: [
          {
            _id: "",
            title: "",
            type: "",
            startDate: "",
            endDate: "",
            location: "",
            locationType: "",
            description: "",
            skills: [],
          },
        ],
      }
    : {
        _id: "",
        title: "",
        type: "",
        startDate: "",
        endDate: "",
        location: "",
        locationType: "",
        description: "",
        isCurrentRole: false,
        skills: [],
      };

  const [company, setCompany] = useState(initialPosition.company || "");
  const [logo, setLogo] = useState(
    initialPosition.logo || "/images/placeholder-company.svg"
  );
  const [positions, setPositions] = useState<Position[]>(
    initialPosition.positions || []
  );
  const [currentSkill, setCurrentSkill] = useState("");
  useEffect(() => {
    if (initialData) {
      if (isPositionMode) {
        setPositions([initialData as Position]);
      } else {
        setCompany((initialData as Experience).company || "");
        setLogo(
          (initialData as Experience).logo || "/images/placeholder-company.svg"
        );
        setPositions((initialData as Experience).positions || []);
      }
    }
  }, [initialData, isPositionMode]);

  // Utility function to format month and year
  const formatMonthYear = (dateString: string): string => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString("default", { month: "short", year: "numeric" });
  };

  // Utility function to convert month-year to ISO format
  const convertToISOMonth = (monthYear: string): string => {
    if (!monthYear) return "";
    return `${monthYear}-01`;
  };

  // Calculate total duration for the company
  const calculateTotalDuration = (): string => {
    if (positions.length === 0) return "";

    const sortedPositions = [...positions].sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );

    const earliestStart = sortedPositions[0].startDate
      ? formatMonthYear(sortedPositions[0].startDate)
      : "";

    const lastPosition = sortedPositions[sortedPositions.length - 1];
    const lastEndDate = lastPosition.endDate;
    const latestEnd = lastEndDate ? formatMonthYear(lastEndDate) : "Present";

    return `${earliestStart} - ${latestEnd}`;
  };

  // Update the specific position in the positions array
  const updatePosition = (index: number, updates: Partial<Position>) => {
    const newPositions = [...positions];
    newPositions[index] = { ...newPositions[index], ...updates };
    setPositions(newPositions);
  };

  // Remove a position from the positions array
  const removePosition = (index: number) => {
    const newPositions = positions.filter((_, i) => i !== index);
    setPositions(newPositions);
  };

  // Add a new skill to a position
  const addSkill = (index: number) => {
    if (currentSkill.trim()) {
      const newPositions = positions.map((position) => ({
        ...position,
        skills: position.skills ? [...position.skills] : undefined,
      }));

      if (newPositions[index].skills !== undefined) {
        newPositions[index].skills.push(currentSkill.trim());
        setPositions(newPositions as Position[]);
        setCurrentSkill("");
      }
    }
  };

  const removeSkill = (positionIndex: number, skillIndex: number) => {
    const newPositions = positions.map((position) => ({
      ...position,
      skills: position.skills ? [...position.skills] : undefined,
    }));

    if (newPositions[positionIndex].skills !== undefined) {
      newPositions[positionIndex].skills.splice(skillIndex, 1);
      setPositions(newPositions as Position[]);
    }
  };
  // Handle the save action for both Experience and Position modes
  // const handleSave = () => {
  //   if (isPositionMode) {
  //     const updatedPosition = {
  //       ...positions[0],
  //       id: positions[0].id ? positions[0].id : uuidv4(),
  //     };

  //     onSave(updatedPosition);
  //   } else {
  //     const experienceWithId: Experience = {
  //       id: initialData?.id ? initialData?.id : uuidv4(),
  //       company,
  //       logo: logo || "/images/placeholder-company.svg",
  //       duration: calculateTotalDuration(),
  //       positions: positions.map((pos) => ({
  //         ...pos,
  //         id: pos.id ? pos.id : uuidv4(),
  //       })),
  //     };
  //     dispatch(addWorkExperience(experienceWithId));
  //     onSave(experienceWithId);
  //   }
  //   onOpenChange(false);
  //   setPositions([
  //     {
  //       title: "",
  //       type: "",
  //       location: "",
  //       startDate: "",
  //       endDate: "",
  //       isCurrentRole: false,
  //       skills: [],
  //       id: "",
  //       locationType: "",
  //       description: "",
  //     },
  //   ]);
  //   setCompany("");
  //   setLogo("");
  //   setCurrentSkill("");
  // };
  const handleSave = () => {
    if (isPositionMode) {
      const updatedPosition = {
        ...positions[0],
      };

      onSave(updatedPosition);
    } else {
      const experienceWithId: Experience = {
        _id: initialData?._id,
        company,
        logo: logo || "/images/placeholder-company.svg",
        duration: calculateTotalDuration(),
        positions: positions?.map((pos) => {
          const { _id, ...rest } = pos;
          return pos._id ? { _id, ...rest } : rest;
        }),
      };

      dispatch(addWorkExperience(experienceWithId));
      onSave(experienceWithId);
    }

    onOpenChange(false);
    setPositions([
      {
        title: "",
        type: "",
        location: "",
        startDate: "",
        endDate: "",
        isCurrentRole: false,
        skills: [],
        locationType: "", // ✅ Ensure required field is included
        description: "",
      },
    ]);
    setCompany("");
    setLogo("");
    setCurrentSkill("");
  };

  // Form validation to ensure required fields are filled
  const isFormValid =
    (isPositionMode ? true : company.trim() !== "") &&
    positions.every(
      (position) =>
        position.title.trim() !== "" &&
        position.type.trim() !== "" &&
        position.location.trim() !== "" &&
        (position.startDate.trim() !== "" || position.isCurrentRole)
    );
  return (
    <DialogWrapper
      open={open}
      onOpenChange={(open) => {
        setPositions([
          {
            title: "",
            type: "",
            location: "",
            startDate: "",
            endDate: "",
            isCurrentRole: false,
            skills: [],
            locationType: "",
            description: "",
          },
        ]);
        setCompany("");
        setLogo("");
        setCurrentSkill("");
        onOpenChange(open);
      }}
      title={
        isPositionMode
          ? "Edit Position"
          : initialData?._id
          ? "Edit Work Experience"
          : "Add Work Experience"
      }
      description={
        isPositionMode
          ? "Share details about your position"
          : "Share details about your professional journey and achievements"
      }
      icon={<Briefcase />}
      onSave={handleSave}
      saveButtonText={
        isPositionMode
          ? "Save Position"
          : initialData?._id
          ? "Update Experience"
          : "Save Experience"
      }
      saveButtonDisabled={!isFormValid}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        {/* Company Details */}
        {!isPositionMode && (
          <div className="space-y-2">
            <Label className="flex items-center text-gray-700 dark:text-gray-300">
              <MapPin className="mr-2 w-4 h-4 text-blue-500" />
              Company Name
            </Label>
            <Input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter Company Name"
              className="rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm"
            />
          </div>
        )}

        {positions.map((position, positionIndex) => (
          <div
            key={positionIndex}
            className="space-y-6 relative bg-gray-50/50 dark:bg-gray-800/30 p-6 rounded-2xl"
          >
            {positions.length > 1 && (
              <button
                type="button"
                onClick={() => removePosition(positionIndex)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Job Title */}
            <div className="space-y-2">
              <Label className="flex items-center text-gray-700 dark:text-gray-300">
                <Briefcase className="mr-2 w-4 h-4 text-purple-500" />
                Job Title
              </Label>
              <Input
                value={position.title}
                onChange={(e) =>
                  updatePosition(positionIndex, { title: e.target.value })
                }
                placeholder="Enter Job Title"
                className="rounded-xl border-2 border-purple-100/50 dark:border-gray-700/50 focus:border-purple-300 dark:focus:border-purple-600 transition-all hover:shadow-sm"
              />
            </div>

            {/* Employment Type */}
            <div className="space-y-2">
              <Label className="flex items-center text-gray-700 dark:text-gray-300">
                <Clock className="mr-2 w-4 h-4 text-indigo-500" />
                Employment Type
              </Label>
              <Select
                value={position.type}
                onValueChange={(value) =>
                  updatePosition(positionIndex, { type: value })
                }
              >
                <SelectTrigger className="w-full rounded-xl border-2 border-indigo-100/50 dark:border-gray-700/50 focus:border-indigo-300">
                  <SelectValue placeholder="Select employment type" />
                </SelectTrigger>
                <SelectContent>
                  {workTypes.map((type) => (
                    <SelectItem
                      key={type.value}
                      value={type.value}
                      className={`${type.color} rounded-lg my-1`}
                    >
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center text-gray-700 dark:text-gray-300">
                    <Calendar className="mr-2 w-4 h-4 text-green-500" />
                    Start Date
                  </Label>
                  <Input
                    type="month"
                    value={position.startDate}
                    onChange={(e) => {
                      const isoDate = e.target.value;
                      updatePosition(positionIndex, { startDate: isoDate });
                    }}
                    className="w-full rounded-xl border-2 border-green-100/50 dark:border-gray-700/50 focus:border-green-300 dark:focus:border-green-600 transition-all hover:shadow-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center text-gray-700 dark:text-gray-300">
                    <Calendar className="mr-2 w-4 h-4 text-red-500" />
                    End Date
                  </Label>
                  <Input
                    type="month"
                    value={position.endDate}
                    onChange={(e) => {
                      const isoDate = e.target.value;
                      updatePosition(positionIndex, {
                        endDate: isoDate,
                        isCurrentRole: false,
                      });
                    }}
                    disabled={position.isCurrentRole}
                    className="w-full rounded-xl border-2 border-red-100/50 dark:border-gray-700/50 focus:border-red-300 dark:focus:border-red-600 transition-all hover:shadow-sm"
                  />
                </div>
              </div>

              {/* Current Role Switch */}
              <div className="flex items-center justify-between bg-blue-50/50 dark:bg-gray-700/30 p-3 rounded-xl hover:bg-blue-100/50 dark:hover:bg-gray-700/40 transition-colors">
                <Label className="flex items-center text-gray-700 dark:text-gray-300">
                  <Clock className="mr-2 w-4 h-4 text-blue-500" />
                  Current Role
                </Label>
                <Switch
                  checked={position.isCurrentRole}
                  onCheckedChange={(checked) =>
                    updatePosition(positionIndex, {
                      isCurrentRole: checked,
                      endDate: checked ? "" : position.endDate,
                    })
                  }
                  className="data-[state=checked]:bg-blue-500"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="flex items-center text-gray-700 dark:text-gray-300">
                  <MapPin className="mr-2 w-4 h-4 text-orange-500" />
                  Location
                </Label>
                <Input
                  value={position.location}
                  onChange={(e) =>
                    updatePosition(positionIndex, { location: e.target.value })
                  }
                  placeholder="City, Country"
                  className="rounded-xl border-2 border-orange-100/50 dark:border-gray-700/50 focus:border-orange-300 dark:focus:border-orange-600 transition-all hover:shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center text-gray-700 dark:text-gray-300">
                  <Clock className="mr-2 w-4 h-4 text-teal-500" />
                  Location Type
                </Label>
                <Select
                  value={position.locationType}
                  onValueChange={(value) =>
                    updatePosition(positionIndex, { locationType: value })
                  }
                >
                  <SelectTrigger className="w-full rounded-xl border-2 border-teal-100/50 dark:border-gray-700/50 focus:border-teal-300">
                    <SelectValue placeholder="Select location type" />
                  </SelectTrigger>
                  <SelectContent>
                    {locationTypes.map((type) => (
                      <SelectItem
                        key={type.value}
                        value={type.value}
                        className={`${type.color} rounded-lg my-1`}
                      >
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label className="flex items-center text-gray-700 dark:text-gray-300">
                <BookOpen className="mr-2 w-4 h-4 text-blue-500" />
                Job Description
              </Label>
              <textarea
                value={position.description}
                onChange={(e) =>
                  updatePosition(positionIndex, { description: e.target.value })
                }
                placeholder="Describe your role and key responsibilities"
                className="w-full min-h-[100px] rounded-xl border-2 border-blue-100/50 dark:border-gray-700/50 focus:border-blue-300 dark:focus:border-blue-600 transition-all hover:shadow-sm p-3"
              />
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label className="flex items-center text-gray-700 dark:text-gray-300">
                <Clock className="mr-2 w-4 h-4 text-green-500" />
                Skills Used
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill(positionIndex);
                    }
                  }}
                  placeholder="Add a skill"
                  className="flex-grow rounded-xl border-2 border-green-100/50 dark:border-gray-700/50 focus:border-green-300 dark:focus:border-green-600 transition-all hover:shadow-sm"
                />
                <Button
                  type="button"
                  onClick={() => addSkill(positionIndex)}
                  className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-colors"
                >
                  Add
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                {position.skills?.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-red-500 transition-colors"
                      onClick={() => removeSkill(positionIndex, skillIndex)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Add Position Button */}
        {!isPositionMode && (
          <Button
            type="button"
            onClick={() =>
              setPositions([
                ...positions,
                {
                  title: "",
                  type: "",
                  startDate: "",
                  endDate: "",
                  location: "",
                  locationType: "",
                  description: "",
                  skills: [],
                },
              ])
            }
            className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl py-2 transition-colors"
          >
            Add Another Position
          </Button>
        )}
      </div>
    </DialogWrapper>
  );
}
