/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// "use client";
// import { useState, useEffect } from "react";
// import { Plus } from "lucide-react";
// // import CourseFormModal from "@/components/courses/CourseFormModal";
// import BulkUploadModal from "@/components/courses/BulkUploadModal";
// import CourseListCard from "@/components/courses/CourseListCard";
// import CutoffsModal from "@/components/courses/CutoffsModal";
// import HeaderWithButton from "@/components/general/HeaderWithButton";
// import { Course, Cutoff } from "@/types/course";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import CourseFormModal from "@/components/courses/CourseFormModal";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// import {
//   getCourses,
//   getExams,
//   getOrganizationCourses,
//   OrganizationCourse,
//   selectOrganizationCourses,
//   selectOrganizationCoursePages,
//   selectOrganizationCourseTotal,
//   selectOrganizationCourseCurrentPage,
//   deleteOrganizationCourse,
// } from "@/store/slices/organizationCourseSlice";
// import Cookies from "js-cookie";
// import Select from "react-select";

// export default function CoursesPage() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const organizationCourses = useAppSelector(selectOrganizationCourses);
//   const organizationCoursesPages = useAppSelector(
//     selectOrganizationCoursePages
//   );
//   const organizationCoursesTotal = useAppSelector(
//     selectOrganizationCourseTotal
//   );
//   const organizationCoursesCurrentPage = useAppSelector(
//     selectOrganizationCourseCurrentPage
//   );
//   const dispatch = useAppDispatch();
//   const [selectedPrograms, setSelectedPrograms] = useState<string[]>([]);
//   const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
//   const [isCutoffsModalOpen, setIsCutoffsModalOpen] = useState(false);
//   const [editingCourse, setEditingCourse] = useState<Course | undefined>();
//   const [isFormModalOpen, setIsFormModalOpen] = useState(false);
//   const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);
//   const [bulkUploadType, setBulkUploadType] = useState<"courses" | "cutoffs">(
//     "courses"
//   );
//   const organizationId = Cookies.get("organizationId");
//   useEffect(() => {
// dispatch(getCourses());
// dispatch(getExams());
//     dispatch(getOrganizationCourses());
//   }, [dispatch, organizationId]);

//   const handleEditCourse = (course: Course) => {
//     console.log("course", course);
//     setEditingCourse(course);
//     setIsFormModalOpen(true);
//   };

//   const handleDeleteCourse = (courseId: string) => {
//     dispatch(deleteOrganizationCourse(courseId));
//     dispatch(getOrganizationCourses());
//   };

//   const handleUpdateCutoffs = (courseId: string) => {
//     // const course = courses.find((c) => c.id === courseId);
//     // if (course) {
//     //   setEditingCourse(course);
//     //   setIsCutoffsModalOpen(true);
//     // }
//   };

//   const handleBulkCourseUpload = (file: File) => {
//     // TODO: Implement bulk course upload
//     console.log("Bulk course upload:", file);
//   };

//   const handleBulkCutoffUpload = (file: File) => {
//     // TODO: Implement bulk cutoff upload
//     console.log("Bulk cutoff upload:", file);
//   };

//   const handleCutoffsSubmit = (courseId: string, cutoffs: Cutoff[]) => {
//     // setCourses((prevCourses) =>
//     //   prevCourses.map((course) =>
//     //     course.id === courseId ? { ...course, cutoffs } : course
//     //   )
//     // );
//     setIsCutoffsModalOpen(false);
//     setEditingCourse(undefined);
//   };

//   const handleBulkUploadClick = (type: "courses" | "cutoffs") => {
//     setBulkUploadType(type);
//     setIsBulkUploadModalOpen(true);
//   };

//   const handleBulkUpload = (file: File) => {
//     if (bulkUploadType === "courses") {
//       handleBulkCourseUpload(file);
//     } else {
//       handleBulkCutoffUpload(file);
//     }
//   };
//   console.log("organizationCoursess", organizationCourses);
//   const departments = Array.from(
//     new Set(
//       organizationCourses
//         .map((course: { department: any }) => course.department)
//         .filter(Boolean) // remove null/undefined
//     )
//   );

//   const coursePrograms = Array.from(
//     new Set(
//       organizationCourses
//         .map((course: { courseProgram: any }) => course.courseProgram)
//         .filter(Boolean)
//     )
//   );

//   return (
//     <div className="page-container pt-16">
//       <div className="space-y-6">
//         <HeaderWithButton
//           title="Courses"
//           description="Manage your courses, update cutoffs, and track applications"
//           buttons={[
//             // {
//             //   text: "Bulk Courses",
//             //   onClick: () => handleBulkUploadClick("courses"),
//             //   icon: Plus,
//             //   klass: "btn-gray",
//             //   kailass: "text-[16px]",
//             //   required: true,
//             // },
//             // {
//             //   text: "Bulk Cut Offs",
//             //   onClick: () => handleBulkUploadClick("cutoffs"),
//             //   icon: Plus,
//             //   klass: "btn-gray",
//             //   kailass: "text-[16px]",
//             //   required: true,
//             // },
//             {
//               text: "Add Course",
//               onClick: () => {
//                 setEditingCourse(undefined);
//                 setIsFormModalOpen(true);
//               },
//               icon: Plus,
//               klass: "btn-blue",
//               kailass: "text-[16px]",
//               required: true,
//             },
//           ]}
//         ></HeaderWithButton>
//         {/* Page Header */}
//         {/* Search and Filters */}
//         <div className="cards">
//           <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
//             {/* Search Input */}
//             <div className="relative flex-1">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search by course name, program, specialization..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             {/* Filters */}
//             <div className="flex flex-wrap gap-4 items-center">
//               {/* Department Filter */}
//               {/* <Select
//                 isMulti
//                 options={departments.map((dept) => ({
//                   value: dept,
//                   label: dept,
//                 }))}
//                 value={selectedDepartments.map((dept) => ({
//                   value: dept,
//                   label: dept,
//                 }))}
//                 onChange={(selectedOptions) =>
//                   setSelectedDepartments(
//                     selectedOptions.map((opt) => opt.value)
//                   )
//                 }
//                 className="w-64"
//                 placeholder="Select Department"
//               /> */}
//               {/* Course Program Filter */}
//               <div className="relative">
//                 {/* <Select
//                   isMulti
//                   options={coursePrograms.map((program) => ({
//                     value: program,
//                     label: program,
//                   }))}
//                   value={selectedPrograms.map((program) => ({
//                     value: program,
//                     label: program,
//                   }))}
//                   onChange={(selectedOptions) =>
//                     setSelectedPrograms(selectedOptions.map((opt) => opt.value))
//                   }
//                   className="w-64"
//                   placeholder="Select Course Program"
//                 /> */}
//               </div>
//               {/* Clear Filters Button */}
//               {(searchQuery ||
//                 selectedDepartments.length > 0 ||
//                 selectedPrograms.length > 0) && (
//                 <button
//                   onClick={() => {
//                     setSearchQuery("");
//                     setSelectedDepartments([]);
//                     setSelectedPrograms([]);
//                   }}
//                   className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
//                 >
//                   Clear Filters
//                 </button>
//               )}
//             </div>
//           </div>
//           {/* Active Filters Display */}
//           {(selectedDepartments.length > 0 || selectedPrograms.length > 0) && (
//             <div className="mt-4 flex flex-wrap gap-2">
//               {selectedDepartments.map((dept) => (
//                 <span
//                   key={`active-dept-${dept}`}
//                   className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
//                 >
//                   {dept}
//                   <button
//                     onClick={() =>
//                       setSelectedDepartments((prev) =>
//                         prev.filter((d) => d !== dept)
//                       )
//                     }
//                     className="ml-1 text-indigo-600 hover:text-indigo-800"
//                   >
//                     ×
//                   </button>
//                 </span>
//               ))}
//               {selectedPrograms.map((program) => (
//                 <span
//                   key={`active-program-${program}`}
//                   className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
//                 >
//                   {program}
//                   <button
//                     onClick={() =>
//                       setSelectedPrograms((prev) =>
//                         prev.filter((p) => p !== program)
//                       )
//                     }
//                     className="ml-1 text-green-600 hover:text-green-800"
//                   >
//                     ×
//                   </button>
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>
//         {/* Courses List */}
//         <div className="listing">
//           <div className="divide-y divide-gray-400">
//             {organizationCourses &&
//               organizationCourses.map((course: any) => (
//                 <CourseListCard
//                   key={course._id}
//                   course={course}
//                   onEdit={() => handleEditCourse(course)}
//                   onDelete={() => handleDeleteCourse(course._id)}
//                   onUpdateCutoffs={() => handleUpdateCutoffs(course._id)}
//                   isAdmin={true}
//                   showCutoffs={true}
//                 />
//               ))}
//           </div>
//           <div className="p-2 font-semibold text-red-500 text-center">
//             {/* {filteredCourses.length === 0 && "No exact matches found"} */}
//           </div>
//         </div>
//       </div>
//       {/* Modals */}
//       {isFormModalOpen && (
//         <CourseFormModal
//           isOpen={isFormModalOpen}
//           initialCourse={editingCourse}
//           onClose={() => {
//             setIsFormModalOpen(false);
//             setEditingCourse(undefined);
//           }}
//         />
//       )}
//       {editingCourse && (
//         <CutoffsModal
//           isOpen={isCutoffsModalOpen}
//           onClose={() => setIsCutoffsModalOpen(false)}
//           onUpdateCutoffs={(courseId: string, cutoffs: Cutoff[]) =>
//             handleCutoffsSubmit(courseId, cutoffs)
//           }
//           course={editingCourse}
//         />
//       )}
//       <BulkUploadModal
//         isOpen={isBulkUploadModalOpen}
//         onClose={() => setIsBulkUploadModalOpen(false)}
//         onUpload={handleBulkUpload}
//         type={bulkUploadType}
//       />
//     </div>
//   );
// }
"use client";

import React, { useEffect, useState } from "react";
import { Input, Select, Pagination } from "antd";
import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  getOrganizationCourses,
  selectOrganizationCourses,
  selectOrganizationCoursePages,
  selectOrganizationCourseTotal,
  // selectOrganizationCourseCurrentPage,
  getExams,
  getCourses,
} from "@/store/slices/organizationCourseSlice";
import Cookies from "js-cookie";
import CourseListCard from "@/components/courses/CourseListCard";
import CourseFormModal from "@/components/courses/CourseFormModal";

const { Search } = Input;
const { Option } = Select;

const levelOptions = ["Diploma", "Undergraduate", "Doctorate", "Certificate"];

const programOptions = [
  "ANM",
  "B. Pharm",
  "B.A.",
  "B.A. LL.B.",
  "B.Arch.",
  "B.Com",
  "B.Com. LL.B",
  "B.Des",
  "B.E.",
  "B.Ecom",
  "B.Ed.",
  "B.El.Ed.",
  "B.FD",
  "B.Lib.I.Sc.",
  "B.Optom",
  "B.P.Ed.",
  "B.Sc.",
  "B.Tech",
  "BAM",
  "BAMS",
  "BASLP",
  "BASMM",
  "BBA",
  "BBA LL.B",
  "BBM",
  "BCA",
  "BDS",
  "BEM",
  "BEMS",
  "BFA",
  "BHM",
  "BHMCT",
  "BHMS",
  "BIB",
  "BJMC",
  "BMC",
  "BMLT",
  "BMM",
  "BMS",
  "BNS",
  "BPA",
  "BPR",
  "BPT",
  "BRM",
  "BSW",
  "BTTM",
  "BVA",
  "CA",
  "CFA",
  "CFP",
  "CMA",
  "CS",
  "Certificate Courses",
  "Diploma Courses",
  "GNM",
  "Higher Secondary School Certificate",
  "Integrated B.Sc. + MHA",
  "Integrated BBA + MBA",
  "Integrated BCA + MCA",
  "LL.B.",
  "MBBS",
  "MD",
  "Ph.D",
  "Pharm.D",
  "Secondary School Certificate",
];

export default function CoursesPage() {
  const dispatch = useAppDispatch();
  const organizationId = Cookies.get("organizationId");

  const organizationCourses = useAppSelector(selectOrganizationCourses);
  const totalPages = useAppSelector(selectOrganizationCoursePages);
  const totalCourses = useAppSelector(selectOrganizationCourseTotal);
  // const currentPage = useAppSelector(selectOrganizationCourseCurrentPage);

  const [search, setSearch] = useState("");
  const [program, setProgram] = useState<string | undefined>();
  const [level, setLevel] = useState<string | undefined>();
  const [page, setPage] = useState(1);

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(undefined);

  useEffect(() => {
    if (!organizationId) return;
    dispatch(getCourses());
    dispatch(getExams());
    dispatch(
      getOrganizationCourses({
        organizationId,
        search,
        program,
        level,
        page,
      })
    );
  }, [search, program, level, page, organizationId]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1); // reset to page 1
  };

  const handleLevelChange = (value: string) => {
    setLevel(value);
    setPage(1);
  };

  const handleProgramChange = (value: string) => {
    setProgram(value);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  return (
    <div className="page-container pt-16 px-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Courses</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => {
            setEditingCourse(undefined);
            setIsFormModalOpen(true);
          }}
        >
          <Plus className="mr-2" size={16} />
          Add Course
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
        <Search
          placeholder="Search by level, program, specialization..."
          onSearch={handleSearch}
          allowClear
          className="w-full md:w-1/3"
          enterButton
        />

        <Select
          placeholder="Select Level"
          onChange={handleLevelChange}
          allowClear
          className="w-full md:w-1/4"
        >
          {levelOptions.map((lvl) => (
            <Option key={lvl} value={lvl}>
              {lvl}
            </Option>
          ))}
        </Select>

        <Select
          placeholder="Select Program"
          onChange={handleProgramChange}
          allowClear
          showSearch
          optionFilterProp="children"
          className="w-full md:w-1/2"
        >
          {programOptions.map((prog) => (
            <Option key={prog} value={prog}>
              {prog}
            </Option>
          ))}
        </Select>
        {/* Pagination */}
      </div>
      {totalCourses > 0 && (
        <div className="flex  my-8">
          <Pagination
            current={page}
            total={totalPages * 10}
            onChange={handlePageChange}
            showSizeChanger={false}
          />
        </div>
      )}

      {/* Course List */}
      <div className="space-y-4">
        {organizationCourses && organizationCourses.length > 0 ? (
          organizationCourses.map((course: any) => (
            <CourseListCard
              key={course._id}
              course={course}
              onEdit={() => {
                setEditingCourse(course);
                setIsFormModalOpen(true);
              }}
              onDelete={() => {}}
              onUpdateCutoffs={() => {}}
              isAdmin={true}
              showCutoffs={true}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10">No courses found.</p>
        )}
      </div>

      {/* Form Modal */}
      {isFormModalOpen && (
        <CourseFormModal
          isOpen={isFormModalOpen}
          initialCourse={editingCourse}
          onClose={() => {
            setIsFormModalOpen(false);
            setEditingCourse(undefined);
          }}
        />
      )}
    </div>
  );
}
