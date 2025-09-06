/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import { OrganizationCourse } from "@/store/slices/organizationCourseSlice";
// import {
//   ChartBarIcon,
//   ChevronDownIcon,
//   ChevronUpIcon,
//   PencilIcon,
//   TrashIcon,
//   UserGroupIcon,
// } from "@heroicons/react/24/outline";
// import Link from "next/link";
// import React, { useState } from "react";
// interface CourseListCardProps {
//   course: OrganizationCourse;
//   onEdit: () => void;
//   onDelete: () => void;
//   onUpdateCutoffs: () => void;
//   isAdmin: boolean;
//   showCutoffs?: boolean;
// }
// export default function CourseListCard({
//   course,
//   onEdit,
//   onDelete,
//   onUpdateCutoffs,
//   isAdmin,
//   showCutoffs = false,
// }: CourseListCardProps) {
//   console.log("organization course", course);
//   const [isCutoffsExpanded, setIsCutoffsExpanded] = useState(false);
//   const handleEditClick = () => {
//     if (onEdit) {
//       onEdit();
//     }
//   };
//   const handleDeleteClick = () => {
//     if (onDelete) {
//       onDelete();
//     }
//   };
//   const handleCutoffsClick = () => {
//     if (onUpdateCutoffs) {
//       onUpdateCutoffs();
//     }
//   };
//   const toggleCutoffs = () => {
//     setIsCutoffsExpanded(!isCutoffsExpanded);
//   };
//   // Add some sample cutoff data if none exists
//   const hasCutoffs = course.cutoffs && course.cutoffs.length > 0;
//   return (
//     <>
//       <div className="p-6">
//         <div className="flex items-start justify-between">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center justify-between mb-5">
//               <div>
//                 <h3 className="text-lg font-semibold text-blue-600">
//                   {course.courseProgram} - {course.courseName}
//                 </h3>
//                 <p className="text-sm font-semibold text-gray-500">
//                   {course.duration} • {course.courseLevel} •{" "}
//                   {course.specialization} • {course.department}
//                 </p>
//                 <p>
//                   <span className="font-bold">Applicable Streams:</span>{" "}
//                   {(course.applicableStreams || []).join(", ")}
//                 </p>
//               </div>
//               <div className="flex items-center gap-4">
//                 <Link
//                   href={`/leads?course=${encodeURIComponent(course.id)}`}
//                   className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
//                 >
//                   <UserGroupIcon className="w-4 h-4" />
//                   <span>Applications</span>
//                   <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
//                     {course.applications?.length || 0}
//                   </span>
//                 </Link>
//                 {/* <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
//                   {course.courseLevel}
//                 </span> */}
//               </div>
//             </div>

//             <div className="grid grid-cols-5 gap-4 mb-4">
//               <div>
//                 <p className="text-xs text-gray-500">Total Intake</p>
//                 <p className="text-sm font-bold">
//                   {/* {course?.intake.total} */}
//                   <span className="text-xs text-gray-500 ml-1">
//                     {/* (MQ: {course?.intake.management}) */}
//                   </span>
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 font-bold">Course Fees</p>
//                 <p className="text-sm font-medium">
//                   {/* {course?.fees.amount} {course?.fees?.duration || "year"} */}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 font-bold">
//                   Highest Package{" "}
//                 </p>
//                 <p className="text-sm font-medium">
//                   {/* {course.highestPackage.amount}{" "} */}
//                   {/* {course.highestPackage?.type || "year"} */}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 font-bold">Eligibility </p>
//                 <p className="text-sm font-medium">
//                   {/* Required: {course.eligibility.courseLevel} -{" "} */}
//                   {/* {course.eligibility.grade} ({course.eligibility.percentage}%) */}
//                 </p>
//                 {/* {(course.eligibility?.educationLevels || []).map(
//                   (level, index) => (
//                     <p key={index} className="text-sm text-gray-600">
//                       {level.level}: {level.grade} ({level.percentage}%)
//                     </p>
//                   )
//                 )} */}
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500 font-bold">
//                   Exams Accepted{" "}
//                 </p>
//                 <p className="text-sm font-medium">
//                   {course.examsAccepted.join(", ")}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center justify-between ">
//               <div className="flex items-center space-x-2 gap-4">
//                 {showCutoffs && (
//                   <button
//                     onClick={toggleCutoffs}
//                     className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium"
//                   >
//                     {isCutoffsExpanded ? (
//                       <>
//                         <ChevronUpIcon className="w-4 h-4" />
//                         Hide Cutoffs
//                       </>
//                     ) : (
//                       <>
//                         <ChevronDownIcon className="w-4 h-4" />
//                         View Cutoffs
//                       </>
//                     )}
//                   </button>
//                 )}
//                 {isAdmin && (
//                   <>
//                     <button
//                       onClick={handleEditClick}
//                       className="text-blue-600 hover:text-blue-800"
//                       title="Edit Course"
//                     >
//                       <PencilIcon className="w-5 h-5" />
//                     </button>
//                     <button
//                       onClick={handleDeleteClick}
//                       className="text-red-600 hover:text-red-800"
//                       title="Delete Course"
//                     >
//                       <TrashIcon className="w-5 h-5" />
//                     </button>
//                     <button
//                       onClick={handleCutoffsClick}
//                       className="text-green-600 hover:text-green-800"
//                       title="Manage Cutoffs"
//                     >
//                       <ChartBarIcon className="w-5 h-5" />
//                     </button>
//                   </>
//                 )}
//               </div>
//             </div>
//             {/* Cutoffs Section */}
//             {isCutoffsExpanded && showCutoffs && (
//               <div className="mt-4 pt-4 border-t border-gray-200">
//                 <div className="flex items-center justify-between mb-3">
//                   <div>
//                     <h4 className="text-sm font-medium text-gray-900">
//                       Cut-off Details
//                     </h4>
//                     <p className="text-xs text-gray-500 mt-1">
//                       Cutoffs for different categories
//                     </p>
//                   </div>
//                   {isAdmin && (
//                     <button
//                       onClick={handleCutoffsClick}
//                       className="text-sm text-green-600 hover:text-green-800 flex items-center gap-1"
//                     >
//                       <ChartBarIcon className="w-4 h-4" />
//                       Update Cutoffs
//                     </button>
//                   )}
//                 </div>
//                 {hasCutoffs ? (
//                   <div className="overflow-x-auto">
//                     <div className="grid grid-cols-1 gap-4">
//                       {course.cutoffs.map((cutoff, index) => (
//                         <div
//                           key={index}
//                           className="bg-white rounded-lg border border-gray-200 overflow-hidden"
//                         >
//                           <div className="bg-gray-50 px-4 py-2 flex items-center justify-between">
//                             <div className="flex items-center gap-2">
//                               <span className="text-sm font-medium text-gray-900">
//                                 Year {cutoff.year}
//                               </span>
//                               <span className="text-xs text-gray-500">•</span>
//                               <span className="text-sm text-gray-600">
//                                 Round {cutoff.round}
//                               </span>
//                             </div>
//                             <span className="text-xs text-gray-500">
//                               Last updated:{" "}
//                               {new Date(cutoff.updatedAt).toLocaleDateString()}
//                             </span>
//                           </div>
//                           <div className="p-4">
//                             <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">General</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.general}
//                                 </p>
//                               </div>
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">OBC</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.obc}
//                                 </p>
//                               </div>
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">SC</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.sc}
//                                 </p>
//                               </div>
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">ST</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.st}
//                                 </p>
//                               </div>
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">EWS</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.ews}
//                                 </p>
//                               </div>
//                               <div className="space-y-1">
//                                 <p className="text-xs text-gray-500">PWD</p>
//                                 <p className="text-sm font-medium text-gray-900">
//                                   {cutoff.pwd}
//                                 </p>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="text-center py-6 bg-white rounded-lg border border-gray-400">
//                     <ChartBarIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                     <p className="text-sm text-gray-500">
//                       No cutoff data available for this course.
//                     </p>
//                     {isAdmin && (
//                       <button
//                         onClick={handleCutoffsClick}
//                         className="mt-2 text-sm text-green-600 hover:text-green-800 flex items-center gap-1 mx-auto"
//                       >
//                         <ChartBarIcon className="w-4 h-4" />
//                         Add Cutoff Data
//                       </button>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
"use client";

import {
  ChartBarIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PencilIcon,
  TrashIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useState } from "react";

interface CourseListCardProps {
  course: any; // You may replace with a specific type later
  onEdit: () => void;
  onDelete: () => void;
  onUpdateCutoffs: () => void;
  isAdmin: boolean;
  showCutoffs?: boolean;
}

export default function CourseListCard({
  course,
  onEdit,
  onDelete,
  onUpdateCutoffs,
  isAdmin,
  showCutoffs = false,
}: CourseListCardProps) {
  const [isCutoffsExpanded, setIsCutoffsExpanded] = useState(false);
  const toggleCutoffs = () => setIsCutoffsExpanded(!isCutoffsExpanded);

  const hasCutoffs = course.cutoffs && course.cutoffs.length > 0;
  const examsAccepted = course?.examsAccepted
    .map((exam: any) => exam.name)
    .join(", ");
  const eligibilityList = course.eligibilityRequirements || [];

  return (
    <div className="p-6 bg-white rounded-lg shadow border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          {/* Title */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-semibold text-blue-600">
                {course.courseId.program} - {course.courseId.name}
              </h3>
              <p className="text-sm font-semibold text-gray-500">
                Duration: {course.duration} years • Level:{" "}
                {course.courseId.level} • Mode: {course.studyMode}
              </p>
              <p>
                <span className="font-bold">Applicable Streams:</span>{" "}
                {(course.applicableStreams || []).join(", ")}
              </p>
              <p>
                <span className="font-bold">Specializations:</span>{" "}
                {(course.specializations || []).join(", ")}
              </p>
            </div>

            {/* Applications Link */}
            <div className="flex items-center gap-4">
              <Link
                href={`/leads?course=${encodeURIComponent(course._id)}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
              >
                <UserGroupIcon className="w-4 h-4" />
                <span>Applications</span>
                <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
                  {course.applications?.length || 0}
                </span>
              </Link>
            </div>
          </div>

          {/* Course Details Grid */}
          <div className="grid grid-cols-5 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500">Total Intake</p>
              <p className="text-sm font-bold">
                {course.totalSeats}
                <span className="text-xs text-gray-500 ml-1">
                  (MQ: {course.managementQuota})
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold">Course Fees</p>
              <p className="text-sm font-medium">
                ₹{course.feesAmount} / {course.feesDuration}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold">Highest Package</p>
              <p className="text-sm font-medium">
                ₹{course.highestPackageAmount}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold">Eligibility</p>
              {eligibilityList.length > 0 ? (
                eligibilityList.map((req: any, idx: number) => (
                  <p key={idx} className="text-sm text-gray-700">
                    {req}
                  </p>
                ))
              ) : (
                <p className="text-sm text-gray-500">Not specified</p>
              )}
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold">Exams Accepted</p>
              <p className="text-sm font-medium">{examsAccepted}</p>
            </div>
          </div>

          {/* Actions and Cutoff Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {showCutoffs && (
                <button
                  onClick={toggleCutoffs}
                  className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium"
                >
                  {isCutoffsExpanded ? (
                    <>
                      <ChevronUpIcon className="w-4 h-4" />
                      Hide Cutoffs
                    </>
                  ) : (
                    <>
                      <ChevronDownIcon className="w-4 h-4" />
                      View Cutoffs
                    </>
                  )}
                </button>
              )}
              {isAdmin && (
                <>
                  <button
                    onClick={onEdit}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit Course"
                  >
                    <PencilIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={onDelete}
                    className="text-red-600 hover:text-red-800"
                    title="Delete Course"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={onUpdateCutoffs}
                    className="text-green-600 hover:text-green-800"
                    title="Manage Cutoffs"
                  >
                    <ChartBarIcon className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Cutoffs Section */}
          {isCutoffsExpanded && showCutoffs && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Cut-off Details
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Cutoffs for different categories
                  </p>
                </div>
                {isAdmin && (
                  <button
                    onClick={onUpdateCutoffs}
                    className="text-sm text-green-600 hover:text-green-800 flex items-center gap-1"
                  >
                    <ChartBarIcon className="w-4 h-4" />
                    Update Cutoffs
                  </button>
                )}
              </div>
              {hasCutoffs ? (
                <div className="overflow-x-auto">
                  <div className="grid grid-cols-1 gap-4">
                    {course.cutoffs.map((cutoff: any, index: number) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg border border-gray-200"
                      >
                        <div className="bg-gray-50 px-4 py-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              Year {cutoff.year}
                            </span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-sm text-gray-600">
                              Round {cutoff.round}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            Last updated:{" "}
                            {new Date(cutoff.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                            {["general", "obc", "sc", "st", "ews", "pwd"].map(
                              (cat) => (
                                <div className="space-y-1" key={cat}>
                                  <p className="text-xs text-gray-500 uppercase">
                                    {cat}
                                  </p>
                                  <p className="text-sm font-medium text-gray-900">
                                    {cutoff[cat]}
                                  </p>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 bg-white rounded-lg border border-gray-400">
                  <ChartBarIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">
                    No cutoff data available for this course.
                  </p>
                  {isAdmin && (
                    <button
                      onClick={onUpdateCutoffs}
                      className="mt-2 text-sm text-green-600 hover:text-green-800 flex items-center gap-1 mx-auto"
                    >
                      <ChartBarIcon className="w-4 h-4" />
                      Add Cutoff Data
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
