// 'use client'

// import React, { useState } from 'react'
// import { FaSearch, FaBookmark, FaChevronDown, FaEye, FaEyeSlash } from 'react-icons/fa'

// export interface CutOff {
//   year: string
//   round: string
//   general: number
//   obc: number
//   sc: number
//   st: number
//   ews: number
//   pwd: number
// }

// export interface Course {
//   id: string
//   department: string
//   level: string
//   program: string
//   name: string
//   description: string
//   specialization: string
//   applicableStreams: string[]
//   duration: string
//   fees: {
//     amount: number
//     duration: string
//   }
//   highestPackage: {
//     amount: number
//     type: string
//   }
//   totalIntake: number
//   managementQuota: number
//   examsAccepted: string[]
//   eligibility: {
//     course: string
//     minPercentage: number
//   }
//   applicationsReceived: number
//   cutOffs: CutOff[]
//   rating: number
//   shortlistedCount: number
//   seats: number
//   placement: string
//   highlights: string[]
// }

// interface CoursesSectionProps {
//   courses: Course[]
// }

// export default function CoursesSection({ courses }: CoursesSectionProps) {
//   const [searchQuery, setSearchQuery] = useState('')
//   const [selectedDepartment, setSelectedDepartment] = useState('')
//   const [selectedLevel, setSelectedLevel] = useState('')
//   const [selectedProgram, setSelectedProgram] = useState('')
//   const [viewType, setViewType] = useState<'all' | 'saved'>('all')
//   const [expandedCutoffs, setExpandedCutoffs] = useState<string[]>([])

//   const departments = Array.from(new Set(courses.map(course => course.department)))
//   const levels = Array.from(new Set(courses.map(course => course.level)))
//   const programs = Array.from(new Set(courses.map(course => course.program)))

//   const toggleCutoffs = (courseId: string) => {
//     setExpandedCutoffs(prev =>
//       prev.includes(courseId)
//         ? prev.filter(id => id !== courseId)
//         : [...prev, courseId]
//     )
//   }

//   const formatFees = (fees: Course['fees']) => {
//     return `₹ ${fees.amount.toLocaleString()} (${fees.duration})`
//   }

//   const formatHighestPackage = (pkg: Course['highestPackage']) => {
//     return `₹ ${pkg.amount} ${pkg.type}`
//   }

//   const formatEligibility = (eligibility: Course['eligibility']) => {
//     return `${eligibility.course} (${eligibility.minPercentage}%)`
//   }

//   const filteredCourses = courses.filter(course => {
//     const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          course.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          course.specialization.toLowerCase().includes(searchQuery.toLowerCase())
//     const matchesDepartment = !selectedDepartment || course.department === selectedDepartment
//     const matchesLevel = !selectedLevel || course.level === selectedLevel
//     const matchesProgram = !selectedProgram || course.program === selectedProgram

//     return matchesSearch && matchesDepartment && matchesLevel && matchesProgram
//   })

//   return (
//     <div className="space-y-4 cardstyle">
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white">
//         <div className="flex items-center gap-2">
//           <span className="text-lg font-semibold">{courses.length} Courses</span>
//           <span className="text-gray-500">offered by</span>
//           <div className="relative">
//             <button className="flex items-center gap-1 text-gray-900 font-medium hover:text-blue-600 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
//               UIM, Karnavati University
//               <FaChevronDown className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//         <div className="flex gap-2">
//           <button
//             onClick={() => setViewType('all')}
//             className={`px-6 py-2 rounded-xl transition-all border ${
//               viewType === 'all'
//                 ? 'bg-blue-600 text-white border-blue-600 shadow-md'
//                 : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
//             }`}
//           >
//             All
//           </button>
//           <button
//             onClick={() => setViewType('saved')}
//             className={`px-6 py-2 rounded-xl transition-all border ${
//               viewType === 'saved'
//                 ? 'bg-blue-600 text-white border-blue-600 shadow-md'
//                 : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
//             }`}
//           >
//             Saved
//           </button>
//         </div>
//       </div>

//       {/* Search and Filter Section */}
//       <div className="bg-white space-y-2 grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="flex flex-col md:flex-row gap-4">
//           <div className="relative flex-1">
//             <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//             autoComplete="nope"
//               type="text"
//               placeholder="Search courses by name, department, or specialization"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//             />
//           </div>
//         </div>

//         <div className="flex flex-wrap gap-4 grid grid-cols-1 md:grid-cols-3">
//           <div className="relative flex-1">
//             <select
//               value={selectedDepartment}
//               onChange={(e) => setSelectedDepartment(e.target.value)}
//               className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//             >
//               <option value="">All Departments</option>
//               {departments.map(dept => (
//                 <option key={dept} value={dept}>{dept}</option>
//               ))}
//             </select>
//             <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           </div>
//           <div className="relative flex-1">
//             <select
//               value={selectedLevel}
//               onChange={(e) => setSelectedLevel(e.target.value)}
//               className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//             >
//               <option value="">All Levels</option>
//               {levels.map(level => (
//                 <option key={level} value={level}>{level}</option>
//               ))}
//             </select>
//             <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           </div>
//           <div className="relative flex-1">
//             <select
//               value={selectedProgram}
//               onChange={(e) => setSelectedProgram(e.target.value)}
//               className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//             >
//               <option value="">All Programs</option>
//               {programs.map(program => (
//                 <option key={program} value={program}>{program}</option>
//               ))}
//             </select>
//             <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//           </div>
//         </div>
//       </div>

//       {/* Course Listings */}
//       <div className="space-y-6">
//         {filteredCourses.map((course) => (
// <div key={course.id} className="cardStyle">
//   <div className="p-6 space-y-6">
//     {/* Header */}
//     <div className="flex justify-between items-start">
//       <div className="space-y-2">
//         <div className="flex items-center gap-2">
//           <h3 className="text-xl font-semibold text-gray-900">{course.name}</h3>
//           <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
//             <span className="text-yellow-500">★</span>
//             <span className="text-blue-700 font-medium">{course.rating}</span>
//           </div>
//         </div>
//         <div className="flex flex-wrap gap-2 text-sm text-gray-600">
//           <span>{course.duration}</span>
//           <span>•</span>
//           <span>{course.level}</span>
//           <span>•</span>
//           <span>{course.program}</span>
//           <span>•</span>
//           <span>{course.department}</span>
//           <span>•</span>
//           <span>{course.specialization}</span>
//         </div>
//       </div>
//       <div className="flex flex-col items-end gap-4">
//         <button className="p-2 text-gray-400 hover:text-blue-600 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200">
//           <FaBookmark className="w-5 h-5" />
//         </button>
//         <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md border border-blue-600">
//           Apply
//         </button>
//       </div>
//     </div>

//     {/* Details Grid */}
//     <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

//         <div>
//           <p className="text-sm text-gray-500">Fees</p>
//           <p className="font-medium">{formatFees(course.fees)}</p>
//         </div>
//         <div>
//           <p className="text-sm text-gray-500">Highest Package</p>
//           <p className="font-medium">{formatHighestPackage(course.highestPackage)}</p>
//         </div>
//         <div>
//           <p className="text-sm text-gray-500">Eligibility</p>
//           <p className="font-medium">{formatEligibility(course.eligibility)}</p>
//         </div>
//         <div>
//           <p className="text-sm text-gray-500">Total Intake</p>
//           <p className="font-medium">{course.managementQuota} (MQ) / {course.totalIntake} </p>
//           {/* <p className="font-medium">{course.managementQuota} (Mgmt. Quota)</p> */}
//         </div>
//         {/* <div>
//           <p className="text-sm text-gray-500">Management Quota</p>
//           <p className="font-medium">{course.managementQuota} seats</p>
//         </div> */}
//         <div>
//           <p className="text-sm text-gray-500">Applications Received</p>
//           <p className="font-medium">{course.applicationsReceived}</p>
//         </div>
//       </div>

//     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//       {/* Applicable Streams */}
//       <div className="">
//         <p className="text-sm text-gray-500 mb-3">Applicable Streams</p>
//         <div className="flex flex-wrap gap-2">
//           {course.applicableStreams.map((stream) => (
//             <span
//               key={stream}
//               className="px-4 py-1.5 bg-white text-gray-700 rounded-xl text-sm border border-gray-200"
//             >
//               {stream}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Exams Accepted */}
//       <div className="">
//         <p className="text-sm text-gray-500 mb-3">Exams Accepted</p>
//         <div className="flex flex-wrap gap-2">
//           {course.examsAccepted.map((exam) => (
//             <span
//               key={exam}
//               className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-sm border border-blue-100"
//             >
//               {exam}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>

//     {/* Cut-offs Section */}
//     {course.cutOffs.length > 0 && (
//       <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
//         <div className="flex items-center justify-between p-4 border-b border-gray-100">
//           <p className="text-sm text-gray-500">Cut-offs {`Availalble`}</p>
//           <button
//             onClick={() => toggleCutoffs(course.id)}
//             className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium px-4 py-1.5 rounded-xl hover:bg-blue-50"
//           >
//             {expandedCutoffs.includes(course.id) ? (
//               <>
//                 <FaEyeSlash className="w-4 h-4" />
//                 Hide Cut-offs
//               </>
//             ) : (
//               <>
//                 <FaEye className="w-4 h-4" />
//                 View Cut-offs
//               </>
//             )}
//           </button>
//         </div>
//         {expandedCutoffs.includes(course.id) && (
//           <div className="p-4 space-y-4">
//             {course.cutOffs.map((cutoff, index) => (
//               <div key={`${cutoff.year}-${cutoff.round}`} className="space-y-3">
//                 <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-white px-4 py-2 rounded-xl border border-gray-200 w-fit">
//                   <span>{cutoff.year}</span>
//                   <span>•</span>
//                   <span>{cutoff.round}</span>
//                 </div>
//                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">General</p>
//                     <p className="font-medium">{cutoff.general}</p>
//                   </div>
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">OBC</p>
//                     <p className="font-medium">{cutoff.obc}</p>
//                   </div>
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">SC</p>
//                     <p className="font-medium">{cutoff.sc}</p>
//                   </div>
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">ST</p>
//                     <p className="font-medium">{cutoff.st}</p>
//                   </div>
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">EWS</p>
//                     <p className="font-medium">{cutoff.ews}</p>
//                   </div>
//                   <div className="bg-white p-4 rounded-xl border border-gray-200">
//                     <p className="text-sm text-gray-500">PWD</p>
//                     <p className="font-medium">{cutoff.pwd}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
// "use client";

// import React, { useState, useEffect } from "react";
// import {
//   FaSearch,
//   FaBookmark,
//   FaChevronDown,
//   FaEye,
//   FaEyeSlash,
// } from "react-icons/fa";
// import { Select, Pagination, Input } from "antd";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// import { getOrganizationCourses } from "@/store/slices/instituteSlice";
// import { useParams } from "next/navigation";

// const { Option } = Select;
// const { Search } = Input;

// export interface CutOff {
//   year: string;
//   round: string;
//   general: number;
//   obc: number;
//   sc: number;
//   st: number;
//   ews: number;
//   pwd: number;
// }

// export interface Course {
//   id: string;
//   department: string;
//   level: string;
//   program: string;
//   name: string;
//   description: string;
//   specialization: string;
//   applicableStreams: string[];
//   duration: string;
//   fees: {
//     amount: number;
//     duration: string;
//   };
//   highestPackage: {
//     amount: number;
//     type: string;
//   };
//   totalIntake: number;
//   managementQuota: number;
//   examsAccepted: string[];
//   eligibility: {
//     course: string;
//     minPercentage: number;
//   };
//   applicationsReceived: number;
//   cutOffs: CutOff[];
//   rating: number;
//   shortlistedCount: number;
//   seats: number;
//   placement: string;
//   highlights: string[];
// }

// const levelOptions = ["Diploma", "Undergraduate", "Doctorate", "Certificate"];

// const programOptions = [
//   "ANM",
//   "B. Pharm",
//   "B.A.",
//   "B.Tech",
//   "Ph.D",
//   "MBBS",
//   "B.Com",
//   "B.Sc.", // ...include other options as per original list
// ];

// export default function CoursesSection({ organization }: any) {
//   const organizationCourses = useAppSelector(
//     (state) => state.institute.organizationCourses
//   );
//   const organizationCoursesPages = useAppSelector(
//     (state) => state.institute.organizationCoursesPages
//   );
//   const organizationCoursesTotal = useAppSelector(
//     (state) => state.institute.organizationCoursesTotal
//   );
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedProgram, setSelectedProgram] = useState<string | undefined>();
//   const [selectedLevel, setSelectedLevel] = useState<string | undefined>();
//   const [page, setPage] = useState(1);
//   const params = useParams();
//   console.log(params.profile);
//   const [expandedCutoffs, setExpandedCutoffs] = useState<string[]>([]);
//   const dispatch = useAppDispatch();
//   const coursesPerPage = 10;

//   const toggleCutoffs = (courseId: string) => {
//     setExpandedCutoffs((prev) =>
//       prev.includes(courseId)
//         ? prev.filter((id) => id !== courseId)
//         : [...prev, courseId]
//     );
//   };

//   // const filteredCourses = courses.filter((course) => {
//   //   const matchesSearch =
//   //     course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//   //     course.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
//   //     course.specialization.toLowerCase().includes(searchQuery.toLowerCase());
//   //   const matchesProgram =
//   //     !selectedProgram || course.program === selectedProgram;
//   //   const matchesLevel = !selectedLevel || course.level === selectedLevel;

//   //   return matchesSearch && matchesProgram && matchesLevel;
//   // });

//   const handleSearch = (value: string) => {
//     setSearchQuery(value);
//     setPage(1);
//   };

//   const handleProgramChange = (value: string) => {
//     setSelectedProgram(value);
//     setPage(1);
//   };

//   const handleLevelChange = (value: string) => {
//     setSelectedLevel(value);
//     setPage(1);
//   };

//   useEffect(() => {
//     setPage(1);
//     if (organization) {
//       dispatch(
//         getOrganizationCourses({
//           organizationId: organization.id,
//           search: "",
//           program: "",
//           level: "",
//           page,
//         })
//       );
//     }
//   }, [selectedProgram, selectedLevel, searchQuery, organization]);

//   return (
//     <div className="space-y-4 cardstyle">
//       {/* Search and Filters */}
//       <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
//         <Search
//           placeholder="Search by course, department, specialization..."
//           onSearch={handleSearch}
//           allowClear
//           enterButton
//           className="w-full md:w-1/3"
//         />

//         <Select
//           placeholder="Select Level"
//           onChange={handleLevelChange}
//           allowClear
//           className="w-full md:w-1/4"
//         >
//           {levelOptions.map((level) => (
//             <Option key={level} value={level}>
//               {level}
//             </Option>
//           ))}
//         </Select>

//         <Select
//           placeholder="Select Program"
//           onChange={handleProgramChange}
//           allowClear
//           showSearch
//           optionFilterProp="children"
//           className="w-full md:w-1/2"
//         >
//           {programOptions.map((prog) => (
//             <Option key={prog} value={prog}>
//               {prog}
//             </Option>
//           ))}
//         </Select>
//       </div>
//       {filteredCourses.length > coursesPerPage && (
//         <Pagination
//           current={page}
//           pageSize={coursesPerPage}
//           total={filteredCourses.length}
//           onChange={setPage}
//           showSizeChanger={false}
//         />
//       )}

//       {/* Courses List */}
//       <div className="space-y-6">
//         {paginatedCourses.length > 0 ? (
//           paginatedCourses.map((course) => (
//             <div
//               key={course.id}
//               className="cardStyle p-6 space-y-4 bg-white rounded-lg shadow"
//             >
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="text-xl font-semibold">{course.name}</h3>
//                   <p className="text-sm text-gray-600">
//                     {course.department} • {course.level} • {course.program}
//                   </p>
//                 </div>
//                 <button className="p-2">
//                   <FaBookmark />
//                 </button>
//               </div>

//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <p className="text-sm text-gray-500">Fees</p>
//                   <p>{`₹ ${course.fees.amount.toLocaleString()} (${
//                     course.fees.duration
//                   })`}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500">Highest Package</p>
//                   <p>{`₹ ${course.highestPackage.amount} ${course.highestPackage.type}`}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500">Eligibility</p>
//                   <p>{`${course.eligibility.course} (${course.eligibility.minPercentage}%)`}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500">Total Intake</p>
//                   <p>{`${course.managementQuota} (MQ) / ${course.totalIntake}`}</p>
//                 </div>
//               </div>

//               {course.cutOffs.length > 0 && (
//                 <div>
//                   <button
//                     onClick={() => toggleCutoffs(course.id)}
//                     className="flex items-center gap-2 text-blue-600"
//                   >
//                     {expandedCutoffs.includes(course.id) ? (
//                       <FaEyeSlash />
//                     ) : (
//                       <FaEye />
//                     )}
//                     {expandedCutoffs.includes(course.id)
//                       ? "Hide Cut-offs"
//                       : "View Cut-offs"}
//                   </button>
//                   {expandedCutoffs.includes(course.id) && (
//                     <div className="mt-2 space-y-2">
//                       {course.cutOffs.map((cutoff) => (
//                         <div
//                           key={`${cutoff.year}-${cutoff.round}`}
//                           className="p-2 bg-gray-50 rounded"
//                         >
//                           <p>{`${cutoff.year} - ${cutoff.round}`}</p>
//                           <p className="text-sm">
//                             Gen: {cutoff.general}, OBC: {cutoff.obc}, SC:{" "}
//                             {cutoff.sc}, ST: {cutoff.st}, EWS: {cutoff.ews},
//                             PWD: {cutoff.pwd}
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="text-center text-gray-500 mt-10">No courses found.</p>
//         )}
//       </div>
//     </div>
//   );
// }
// "use client";

// import React, { useState, useEffect } from "react";
// import { FaBookmark, FaEye, FaEyeSlash } from "react-icons/fa";
// import { Select, Pagination, Input } from "antd";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// import { getOrganizationCourses } from "@/store/slices/instituteSlice";
// import { useParams } from "next/navigation";

// const { Option } = Select;
// const { Search } = Input;

// const levelOptions = ["Diploma", "Undergraduate", "Doctorate", "Certificate"];

// const programOptions = [
//   "ANM",
//   "B. Pharm",
//   "B.A.",
//   "B.Tech",
//   "Ph.D",
//   "MBBS",
//   "B.Com",
//   "B.Sc.", // Include other options as necessary
// ];

// export default function CoursesSection({ organization }) {
//   const organizationCourses = useAppSelector(
//     (state) => state.institute.organizationCourses
//   );
//   const organizationCoursesPages = useAppSelector(
//     (state) => state.institute.organizationCoursesPages
//   );
//   const organizationCoursesTotal = useAppSelector(
//     (state) => state.institute.organizationCoursesTotal
//   );

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedProgram, setSelectedProgram] = useState(undefined);
//   const [selectedLevel, setSelectedLevel] = useState(undefined);
//   const [page, setPage] = useState(1);
//   const [expandedCutoffs, setExpandedCutoffs] = useState([]);

//   const params = useParams();
//   const dispatch = useAppDispatch();

//   const toggleCutoffs = (courseId) => {
//     setExpandedCutoffs((prev) =>
//       prev.includes(courseId)
//         ? prev.filter((id) => id !== courseId)
//         : [...prev, courseId]
//     );
//   };

//   const handleSearch = (value) => {
//     setSearchQuery(value);
//     setPage(1);
//   };

//   const handleProgramChange = (value) => {
//     setSelectedProgram(value);
//     setPage(1);
//   };

//   const handleLevelChange = (value) => {
//     setSelectedLevel(value);
//     setPage(1);
//   };

//   useEffect(() => {
//     if (organization) {
//       dispatch(
//         getOrganizationCourses({
//           organizationId: organization.id,
//           search: searchQuery,
//           program: selectedProgram || "",
//           level: selectedLevel || "",
//           page,
//         })
//       );
//     }
//   }, [
//     selectedProgram,
//     selectedLevel,
//     searchQuery,
//     organization,
//     page,
//     dispatch,
//   ]);
//   console.log(organizationCourses);
//   return (
//     <div className="space-y-4 cardstyle">
//       <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
//         <Search
//           placeholder="Search by course, department, specialization..."
//           onSearch={handleSearch}
//           allowClear
//           enterButton
//           className="w-full md:w-1/3"
//         />

//         <Select
//           placeholder="Select Level"
//           onChange={handleLevelChange}
//           allowClear
//           className="w-full md:w-1/4"
//         >
//           {levelOptions.map((level) => (
//             <Option key={level} value={level}>
//               {level}
//             </Option>
//           ))}
//         </Select>

//         <Select
//           placeholder="Select Program"
//           onChange={handleProgramChange}
//           allowClear
//           showSearch
//           optionFilterProp="children"
//           className="w-full md:w-1/2"
//         >
//           {programOptions.map((prog) => (
//             <Option key={prog} value={prog}>
//               {prog}
//             </Option>
//           ))}
//         </Select>
//       </div>

//       {organizationCoursesPages > 1 && (
//         <Pagination
//           current={page}
//           pageSize={10}
//           total={organizationCoursesTotal}
//           onChange={setPage}
//           showSizeChanger={false}
//         />
//       )}

//       <div className="space-y-6">
//         {organizationCourses.length > 0 ? (
//           organizationCourses.map((course) => (
//             <>
//               <div key={course.id} className="cardStyle">
//                 <div className="p-6 space-y-6">
//                   {/* Header */}
//                   <div className="flex justify-between items-start">
//                     <div className="space-y-2">
//                       <div className="flex items-center gap-2">
//                         <h3 className="text-xl font-semibold text-gray-900">
//                           {course.courseId.name}
//                         </h3>
//                         {/* <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
//                           <span className="text-yellow-500">★</span>
//                           <span className="text-blue-700 font-medium">
//                             {course.rating}
//                           </span>
//                         </div>
//                       </div> */}
//                         <div className="flex flex-wrap gap-2 text-sm text-gray-600">
//                           <span>{course.duration}</span>
//                           <span>•</span>
//                           <span>{course.courseId.level}</span>
//                           <span>•</span>
//                           <span>{course.courseId.program}</span>
//                           <span>•</span>
//                           <span>{course.courseId.name}</span>
//                           <span>•</span>
//                           <span>
//                             {course.specializations.map((specialization) => (
//                               <span
//                                 key={specialization}
//                                 className="px-4 py-1.5 bg-white text-gray-700 rounded-xl text-sm border border-gray-200"
//                               >
//                                 {specialization}
//                               </span>
//                             ))}
//                           </span>
//                         </div>
//                       </div>
//                       <div className="flex flex-col items-end gap-4">
//                         <button className="p-2 text-gray-400 hover:text-blue-600 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200">
//                           <FaBookmark className="w-5 h-5" />
//                         </button>
//                         <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md border border-blue-600">
//                           Apply
//                         </button>
//                       </div>
//                     </div>

//                     {/* Details Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
//                       <div>
//                         <p className="text-sm text-gray-500">Fees</p>
//                         <p className="font-medium">
//                           `₹ ${course.feesAmount} (${course.feesDuration})`
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Highest Package</p>
//                         <p className="font-medium">
//                           `₹ ${course.highestPackageAmount}`
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Eligibility</p>
//                         <p className="font-medium">
//                           {
//                             course.eligibilityRequirements.map(
//                               (eligibilityRequirement) =>
//                                 `${eligibilityRequirement}`
//                             ).course
//                           }
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Total Intake</p>
//                         <p className="font-medium">
//                           {course.managementQuota} (MQ) / {course.totalSeats}{" "}
//                         </p>
//                         {/* <p className="font-medium">{course.managementQuota} (Mgmt. Quota)</p> */}
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">
//                           Management Quota
//                         </p>
//                         <p className="font-medium">
//                           {course.managementQuota} seats
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">
//                           Applications Received
//                         </p>
//                         <p className="font-medium">
//                           {course.applicationsReceived}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       {/* Applicable Streams */}
//                       <div className="">
//                         <p className="text-sm text-gray-500 mb-3">
//                           Applicable Streams
//                         </p>
//                         <div className="flex flex-wrap gap-2">
//                           {course.applicableStreams.map((stream) => (
//                             <span
//                               key={stream}
//                               className="px-4 py-1.5 bg-white text-gray-700 rounded-xl text-sm border border-gray-200"
//                             >
//                               {stream}
//                             </span>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Exams Accepted */}
//                       <div className="">
//                         <p className="text-sm text-gray-500 mb-3">
//                           Exams Accepted
//                         </p>
//                         <div className="flex flex-wrap gap-2">
//                           {course.examsAccepted.map((exam) => (
//                             <span
//                               key={exam._id}
//                               className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-sm border border-blue-100"
//                             >
//                               {exam.name}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </>
//             // <div
//             //   key={course.id}
//             //   className="cardStyle p-6 space-y-4 bg-white rounded-lg shadow"
//             // >
//             //   <div className="flex justify-between items-start">
//             //     <div>
//             //       <h3 className="text-xl font-semibold">{course.name}</h3>
//             //       <p className="text-sm text-gray-600">
//             //         {course.courseId.name} • {course.level} • {course.program}
//             //       </p>
//             //     </div>
//             //     <button className="p-2">
//             //       <FaBookmark />
//             //     </button>
//             //   </div>
//             //   {/* Additional course details */}
//             // </div>
//           ))
//         ) : (
//           <p className="text-center text-gray-500 mt-10">No courses found.</p>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import { FaBookmark, FaEye, FaEyeSlash } from "react-icons/fa";
import { Select, Pagination, Input } from "antd";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { getOrganizationCourses } from "@/store/slices/instituteSlice";
import { useParams } from "next/navigation";

const { Option } = Select;
const { Search } = Input;

const levelOptions = ["Diploma", "Undergraduate", "Doctorate", "Certificate"];
const programOptions = [
  "ANM",
  "B. Pharm",
  "B.A.",
  "B.Tech",
  "Ph.D",
  "MBBS",
  "B.Com",
  "B.Sc.",
];

export default function CoursesSection({ organization }: any) {
  const organizationCourses = useAppSelector(
    (state) => state.institute.organizationCourses
  );
  const organizationCoursesPages = useAppSelector(
    (state) => state.institute.organizationCoursesPages
  );
  const organizationCoursesTotal = useAppSelector(
    (state) => state.institute.organizationCoursesTotal
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState();
  const [selectedLevel, setSelectedLevel] = useState();
  const [page, setPage] = useState(1);
  const [expandedCutoffs, setExpandedCutoffs] = useState([]);

  const params = useParams();
  const dispatch = useAppDispatch();

  const toggleCutoffs = (courseId: string) => {
    setExpandedCutoffs((prev: any) =>
      prev.includes(courseId)
        ? prev.filter((id: string) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSearch = (value: string) => {
    setPage(1);
    setSearchQuery(value);
  };

  const handleProgramChange = (value: any) => {
    setPage(1);
    setSelectedProgram(value);
  };

  const handleLevelChange = (value: any) => {
    setPage(1);
    setSelectedLevel(value);
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  useEffect(() => {
    if (organization) {
      dispatch(
        getOrganizationCourses({
          organizationId: organization.id,
          search: searchQuery,
          program: selectedProgram || "",
          level: selectedLevel || "",
          page,
        })
      );
    }
  }, [
    selectedProgram,
    selectedLevel,
    searchQuery,
    organization,
    page,
    dispatch,
  ]);

  const formatFees = (amount: number, duration: string) =>
    `₹ ${amount.toLocaleString()} (${duration})`;
  const formatPackage = (amount: number) => `₹ ${amount.toLocaleString()}`;

  return (
    <div className="space-y-4 cardstyle">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
        <Search
          placeholder="Search by course, department, specialization..."
          onSearch={handleSearch}
          allowClear
          enterButton
          className="w-full md:w-1/3"
        />

        <Select
          placeholder="Select Level"
          onChange={handleLevelChange}
          allowClear
          className="w-full md:w-1/4"
        >
          {levelOptions.map((level) => (
            <Option key={level} value={level}>
              {level}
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
      </div>

      <Pagination
        current={page}
        pageSize={10}
        total={organizationCoursesTotal}
        onChange={handlePageChange}
        showSizeChanger={false}
      />

      <div className="space-y-6">
        {organizationCourses.length > 0 ? (
          organizationCourses.map((course: any) => (
            <div
              key={course._id}
              className="cardStyle p-6 space-y-6 bg-white rounded-lg shadow"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {course.courseId?.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                    <span>{course.duration}</span>
                    <span>•</span>
                    <span>{course.courseId?.level}</span>
                    <span>•</span>
                    <span>{course.courseId?.program}</span>
                    <span>•</span>
                    <span>{course.courseId?.name}</span>
                    {course.specializations?.length > 0 && (
                      <>
                        <span>•</span>
                        {course.specializations.map((spec: string) => (
                          <span
                            key={spec}
                            className="px-4 py-1.5 bg-white text-gray-700 rounded-xl text-sm border border-gray-200"
                          >
                            {spec}
                          </span>
                        ))}
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <button className="p-2 text-gray-400 hover:text-blue-600 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200">
                    <FaBookmark className="w-5 h-5" />
                  </button>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md border border-blue-600">
                    Apply
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div>
                  <p className="text-sm text-gray-500">Fees</p>
                  <p className="font-medium">
                    {formatFees(course.feesAmount, course.feesDuration)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Highest Package</p>
                  <p className="font-medium">
                    {formatPackage(course.highestPackageAmount)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Intake</p>
                  <p className="font-medium">
                    {course.managementQuota} (MQ) / {course.totalSeats}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Applications Received</p>
                  <p className="font-medium">{course.applicationsReceived}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-3">
                    Applicable Streams
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {course.applicableStreams.map((stream: string) => (
                      <span
                        key={stream}
                        className="px-4 py-1.5 bg-white text-gray-700 rounded-xl text-sm border border-gray-200"
                      >
                        {stream}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-3">Exams Accepted</p>
                  <div className="flex flex-wrap gap-2">
                    {course.examsAccepted.map(
                      (exam: { _id: string; name: string }) => (
                        <span
                          key={exam._id}
                          className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-sm border border-blue-100"
                        >
                          {exam.name}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Cutoffs Section */}
              {/* {course?.cutOffs?.length > 0 && (
                <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <p className="text-sm text-gray-500">Cut-offs Available</p>
                    <button
                      onClick={() => toggleCutoffs(course?._id)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium px-4 py-1.5 rounded-xl hover:bg-blue-50"
                    >
                      {expandedCutoffs.includes(course?._id) ? (
                        <>
                          <FaEyeSlash className="w-4 h-4" /> Hide Cut-offs
                        </>
                      ) : (
                        <>
                          <FaEye className="w-4 h-4" /> View Cut-offs
                        </>
                      )}
                    </button>
                  </div>

                  {expandedCutoffs.includes(course._id) && (
                    <div className="p-4 space-y-4">
                      {course.cutOffs.map((cutoff) => (
                        <div
                          key={`${cutoff.year}-${cutoff.round}`}
                          className="space-y-3"
                        >
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-white px-4 py-2 rounded-xl border border-gray-200 w-fit">
                            <span>{cutoff.year}</span>
                            <span>•</span>
                            <span>{cutoff.round}</span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {["general", "obc", "sc", "st", "ews", "pwd"].map(
                              (category) => (
                                <div
                                  key={category}
                                  className="bg-white p-4 rounded-xl border border-gray-200"
                                >
                                  <p className="text-sm text-gray-500">
                                    {category.toUpperCase()}
                                  </p>
                                  <p className="font-medium">
                                    {cutoff[category]}
                                  </p>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )} */}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10">No courses found.</p>
        )}
      </div>
    </div>
  );
}
