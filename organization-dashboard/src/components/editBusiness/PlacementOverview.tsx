// "use client";

// import React, { useState } from "react";
// import { Dialog } from "@headlessui/react";
// import { PlacementCompany, PlacementStatistics } from "@/types/business";
// import PlacementCompanyCard from "./view/PlacementCompanyCard";
// import AddPlacementCompanyDialog from "./dialog/AddPlacementCompanyDialog";
// import AddPlacementStatsDialog from "./dialog/AddPlacementStatsDialog";

// export default function PlacementOverview() {
//   const [placementCompanies, setPlacementCompanies] = useState<
//     PlacementCompany[]
//   >([]);
//   const [isCompanyDialogOpen, setIsCompanyDialogOpen] = useState(false);
//   const [editingCompany, setEditingCompany] = useState<PlacementCompany | null>(
//     null
//   );
//   const [error, setError] = useState<string | null>(null);
//   const [deleteConfirmation, setDeleteConfirmation] = useState<{
//     id: string;
//     name: string;
//   } | null>(null);
//   const [processDescription, setProcessDescription] = useState("");
//   const [selectedYear, setSelectedYear] = useState(
//     new Date().getFullYear().toString()
//   );
//   const [placementStats, setPlacementStats] = useState<PlacementStatistics[]>(
//     []
//   );
//   const [isStatsDialogOpen, setIsStatsDialogOpen] = useState(false);
//   const [editingStats, setEditingStats] = useState<PlacementStatistics | null>(
//     null
//   );

//   // Generate last 5 years for the dropdown
//   const years = Array.from({ length: 5 }, (_, i) =>
//     (new Date().getFullYear() - i).toString()
//   );

//   const handleYearChange = (year: string) => {
//     setSelectedYear(year);
//   };

//   const handleAddStats = (stats: PlacementStatistics) => {
//     // Check if stats for this year already exist
//     const existingIndex = placementStats.findIndex(
//       (s) => s.year === stats.year
//     );

//     if (existingIndex >= 0) {
//       // Update existing stats
//       setPlacementStats(
//         placementStats.map((s, index) => (index === existingIndex ? stats : s))
//       );
//     } else {
//       // Add new stats
//       setPlacementStats([...placementStats, stats]);
//     }
//     setIsStatsDialogOpen(false);
//     setEditingStats(null);
//   };

//   const handleEditStats = () => {
//     const currentStats = placementStats.find((s) => s.year === selectedYear);
//     if (currentStats) {
//       setEditingStats(currentStats);
//       setIsStatsDialogOpen(true);
//     }
//   };

//   // Get current year's stats
//   const currentStats = placementStats.find((s) => s.year === selectedYear) || {
//     year: selectedYear,
//     totalPlacements: "0",
//     placementRate: "0",
//     highestPackage: "0",
//     companiesVisited: "0",
//   };

//   const handleAddCompany = (company: PlacementCompany) => {
//     // Only check for duplicates when adding a new company
//     if (!editingCompany) {
//       const isDuplicate = placementCompanies.some(
//         (c) => c.name.toLowerCase() === company.name.toLowerCase()
//       );

//       if (isDuplicate) {
//         setError("A company with this name already exists");
//         return;
//       }
//     }

//     if (editingCompany) {
//       setPlacementCompanies(
//         placementCompanies.map((c) =>
//           c.id === editingCompany.id ? company : c
//         )
//       );
//     } else {
//       setPlacementCompanies([
//         ...placementCompanies,
//         { ...company, id: Date.now().toString() },
//       ]);
//     }
//     setIsCompanyDialogOpen(false);
//     setEditingCompany(null);
//     setError(null);
//   };

//   const handleEditCompany = (company: PlacementCompany) => {
//     setEditingCompany(company);
//     setIsCompanyDialogOpen(true);
//   };

//   const handleDeleteCompany = (id: string, name: string) => {
//     setDeleteConfirmation({ id, name });
//   };

//   const confirmDelete = () => {
//     if (!deleteConfirmation) return;
//     setPlacementCompanies(
//       placementCompanies.filter((c) => c.id !== deleteConfirmation.id)
//     );
//     setDeleteConfirmation(null);
//   };

//   // Sort companies by package offered (highest first)
//   const sortedCompanies = [...placementCompanies].sort(
//     (a, b) => parseFloat(b.packageOffered) - parseFloat(a.packageOffered)
//   );

//   return (
//     <div className="space-y-8">
//       {/* Placement Statistics Section */}
//       {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-xl font-semibold text-gray-900">Placement Statistics</h2>
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <label htmlFor="year" className="text-sm font-medium text-gray-700">
//                 Year:
//               </label>
//               <select
//                 id="year"
//                 value={selectedYear}
//                 onChange={(e) => handleYearChange(e.target.value)}
//                 className="px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//               >
//                 {years.map((year) => (
//                   <option key={year} value={year}>
//                     {year}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <button
//               onClick={() => {
//                 setEditingStats(null);
//                 setIsStatsDialogOpen(true);
//               }}
//               className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//             >
//               Add Statistics
//             </button>
//             {placementStats.some(s => s.year === selectedYear) && (
//               <button
//                 onClick={handleEditStats}
//                 className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Edit Statistics
//               </button>
//             )}
//           </div>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="bg-blue-50 rounded-lg p-4">
//             <div className="flex items-center">
//               <div className="p-2 bg-blue-100 rounded-lg">
//                 <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                 </svg>
//               </div>
//               <div className="ml-4">
//                 <h3 className="text-sm font-medium text-blue-600">Total Placements</h3>
//                 <p className="text-2xl font-semibold text-gray-900">{currentStats.totalPlacements}</p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-green-50 rounded-lg p-4">
//             <div className="flex items-center">
//               <div className="p-2 bg-green-100 rounded-lg">
//                 <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <div className="ml-4">
//                 <h3 className="text-sm font-medium text-green-600">Placement Rate</h3>
//                 <p className="text-2xl font-semibold text-gray-900">{currentStats.placementRate}%</p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-purple-50 rounded-lg p-4">
//             <div className="flex items-center">
//               <div className="p-2 bg-purple-100 rounded-lg">
//                 <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <div className="ml-4">
//                 <h3 className="text-sm font-medium text-purple-600">Highest Package</h3>
//                 <p className="text-2xl font-semibold text-gray-900">{currentStats.highestPackage} LPA</p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-purple-50 rounded-lg p-4">
//             <div className="flex items-center">
//               <div className="p-2 bg-purple-100 rounded-lg">
//                 <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <div className="ml-4">
//                 <h3 className="text-sm font-medium text-purple-600">Companies Visited</h3>
//                 <p className="text-2xl font-semibold text-gray-900">{currentStats.companiesVisited}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div> */}

//       {/* Placement Process Section */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <h2 className="text-xl font-semibold text-gray-900 mb-6">
//           Placement Process
//         </h2>
//         <div className="space-y-4">
//           <div>
//             <label
//               htmlFor="process"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Pre-Placement Training
//             </label>
//             <div className="relative">
//               <textarea
//                 id="process"
//                 value={processDescription}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   if (value.length <= 500) {
//                     setProcessDescription(value);
//                   }
//                 }}
//                 rows={4}
//                 maxLength={500}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Describe the Pre-Placement Training..."
//               />
//               <div className="absolute bottom-2 right-2 text-xs text-gray-500">
//                 {processDescription.length}/500
//               </div>
//             </div>
//           </div>
//           <div>
//             <label
//               htmlFor="process"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Company Registration
//             </label>
//             <div className="relative">
//               <textarea
//                 id="process"
//                 value={processDescription}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   if (value.length <= 500) {
//                     setProcessDescription(value);
//                   }
//                 }}
//                 rows={4}
//                 maxLength={500}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Describe the Company Registration..."
//               />
//               <div className="absolute bottom-2 right-2 text-xs text-gray-500">
//                 {processDescription.length}/500
//               </div>
//             </div>
//           </div>
//           <div>
//             <label
//               htmlFor="process"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Selection Process
//             </label>
//             <div className="relative">
//               <textarea
//                 id="process"
//                 value={processDescription}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   if (value.length <= 500) {
//                     setProcessDescription(value);
//                   }
//                 }}
//                 rows={4}
//                 maxLength={500}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Describe the Selection Process..."
//               />
//               <div className="absolute bottom-2 right-2 text-xs text-gray-500">
//                 {processDescription.length}/500
//               </div>
//             </div>
//           </div>
//           <div>
//             <label
//               htmlFor="process"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Offer & Acceptance
//             </label>
//             <div className="relative">
//               <textarea
//                 id="process"
//                 value={processDescription}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   if (value.length <= 500) {
//                     setProcessDescription(value);
//                   }
//                 }}
//                 rows={4}
//                 maxLength={500}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Describe the Offer & Acceptance..."
//               />
//               <div className="absolute bottom-2 right-2 text-xs text-gray-500">
//                 {processDescription.length}/500
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Top Recruiters Section */}
//       {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-xl font-semibold text-gray-900">
//             Top Recruiters
//           </h2>
//           <button
//             onClick={() => {
//               setEditingCompany(null);
//               setError(null);
//               setIsCompanyDialogOpen(true);
//             }}
//             className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//           >
//             Add Company
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {sortedCompanies.map((company) => (
//             <PlacementCompanyCard
//               key={company.id}
//               company={company}
//               onEdit={handleEditCompany}
//               onDelete={() => handleDeleteCompany(company.id, company.name)}
//             />
//           ))}
//         </div>
//       </div> */}

//       {/* Add/Edit Company Dialog */}
//       {/* <AddPlacementCompanyDialog
//         isOpen={isCompanyDialogOpen}
//         onClose={() => {
//           setIsCompanyDialogOpen(false);
//           setEditingCompany(null);
//           setError(null);
//         }}
//         onSave={handleAddCompany}
//         initialData={editingCompany || undefined}
//         error={error}
//       /> */}

//       {/* Add/Edit Statistics Dialog */}
//       {/* <AddPlacementStatsDialog
//         isOpen={isStatsDialogOpen}
//         onClose={() => {
//           setIsStatsDialogOpen(false);
//           setEditingStats(null);
//         }}
//         onSave={handleAddStats}
//         initialData={editingStats || undefined}
//         error={error}
//       /> */}

//       {/* Delete Confirmation Dialog */}
//       {/* <Dialog
//         open={!!deleteConfirmation}
//         onClose={() => setDeleteConfirmation(null)}
//         className="relative z-50"
//       >
//         <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

//         <div className="fixed inset-0 flex items-center justify-center p-4">
//           <Dialog.Panel className="mx-auto max-w-sm w-full bg-white rounded-xl shadow-lg">
//             <div className="p-6">
//               <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
//                 Confirm Delete
//               </Dialog.Title>

//               <p className="text-sm text-gray-500 mb-6">
//                 Are you sure you want to delete {deleteConfirmation?.name}? This
//                 action cannot be undone.
//               </p>

//               <div className="flex items-center justify-end gap-4">
//                 <button
//                   onClick={() => setDeleteConfirmation(null)}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={confirmDelete}
//                   className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </Dialog.Panel>
//         </div>
//       </Dialog> */}
//     </div>
//   );
// }
"use client";

import React, { useEffect, useState } from "react";
// import { Dialog } from "@headlessui/react";
// import { PlacementCompany } from "@/types/business";
// import PlacementCompanyCard from "./view/PlacementCompanyCard";
// import AddPlacementCompanyDialog from "./dialog/AddPlacementCompanyDialog";
// import AddPlacementStatsDialog from "./dialog/AddPlacementStatsDialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { updateOrganizationPlacementOverView } from "@/store/slices/organizationSlice";

export default function PlacementOverview() {
  const profileOverview = useAppSelector(
    (state) => state.organization.profile?.placementOverView
  );

  // const [placementCompanies, setPlacementCompanies] = useState<
  //   PlacementCompany[]
  // >([]);
  // const [isCompanyDialogOpen, setIsCompanyDialogOpen] = useState(false);
  // const [editingCompany, setEditingCompany] = useState<PlacementCompany | null>(
  //   null
  // );
  // const [error, setError] = useState<string | null>(null);
  // const [deleteConfirmation, setDeleteConfirmation] = useState<{
  //   id: string;
  //   name: string;
  // } | null>(null);
  // const [selectedYear, setSelectedYear] = useState(
  //   new Date().getFullYear().toString()
  // );
  // const [placementStats, setPlacementStats] = useState<PlacementStatistics[]>(
  //   []
  // );
  // const [isStatsDialogOpen, setIsStatsDialogOpen] = useState(false);
  // const [editingStats, setEditingStats] = useState<PlacementStatistics | null>(
  //   null
  // );

  const [processDescription, setProcessDescription] = useState({
    prePlacementTraining: "",
    companyRegistration: "",
    selectionProcess: "",
    offerAcceptance: "",
  });

  // Load from profile
  useEffect(() => {
    if (profileOverview) {
      setProcessDescription({
        prePlacementTraining: profileOverview.prePlacementTraining || "",
        companyRegistration: profileOverview.companyRegistration || "",
        selectionProcess: profileOverview.selectionProcess || "",
        offerAcceptance: profileOverview.offerAcceptance || "",
      });
    }
  }, [profileOverview]);

  // const years = Array.from({ length: 5 }, (_, i) =>
  //   (new Date().getFullYear() - i).toString()
  // );

  // const handleYearChange = (year: string) => {
  //   setSelectedYear(year);
  // };

  // const handleAddStats = (stats: PlacementStatistics) => {
  //   const existingIndex = placementStats.findIndex(
  //     (s) => s.year === stats.year
  //   );

  //   if (existingIndex >= 0) {
  //     setPlacementStats(
  //       placementStats.map((s, index) => (index === existingIndex ? stats : s))
  //     );
  //   } else {
  //     setPlacementStats([...placementStats, stats]);
  //   }
  //   setIsStatsDialogOpen(false);
  //   setEditingStats(null);
  // };

  // const handleEditStats = () => {
  //   const currentStats = placementStats.find((s) => s.year === selectedYear);
  //   if (currentStats) {
  //     setEditingStats(currentStats);
  //     setIsStatsDialogOpen(true);
  //   }
  // };

  // const currentStats = placementStats.find((s) => s.year === selectedYear) || {
  //   year: selectedYear,
  //   totalPlacements: "0",
  //   placementRate: "0",
  //   highestPackage: "0",
  //   companiesVisited: "0",
  // };

  // const handleAddCompany = (company: PlacementCompany) => {
  //   if (!editingCompany) {
  //     const isDuplicate = placementCompanies.some(
  //       (c) => c.name.toLowerCase() === company.name.toLowerCase()
  //     );

  //     if (isDuplicate) {
  //       setError("A company with this name already exists");
  //       return;
  //     }
  //   }

  //   if (editingCompany) {
  //     setPlacementCompanies(
  //       placementCompanies.map((c) =>
  //         c.id === editingCompany.id ? company : c
  //       )
  //     );
  //   } else {
  //     setPlacementCompanies([
  //       ...placementCompanies,
  //       { ...company, id: Date.now().toString() },
  //     ]);
  //   }

  //   setIsCompanyDialogOpen(false);
  //   setEditingCompany(null);
  //   setError(null);
  // };

  // const handleEditCompany = (company: PlacementCompany) => {
  //   setEditingCompany(company);
  //   setIsCompanyDialogOpen(true);
  // };

  // const handleDeleteCompany = (id: string, name: string) => {
  //   setDeleteConfirmation({ id, name });
  // };

  // const confirmDelete = () => {
  //   if (!deleteConfirmation) return;
  //   setPlacementCompanies(
  //     placementCompanies.filter((c) => c.id !== deleteConfirmation.id)
  //   );
  //   setDeleteConfirmation(null);
  // };

  // const sortedCompanies = [...placementCompanies].sort(
  //   (a, b) => parseFloat(b.packageOffered) - parseFloat(a.packageOffered)
  // );
  const dispatch = useAppDispatch();
  return (
    <div className="space-y-8">
      {/* Placement Statistics Section */}
      {/* (leave as-is, commented) */}

      {/* Placement Process Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Placement Process
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(updateOrganizationPlacementOverView(processDescription));
            // TODO: Replace with actual dispatch or API call
            console.log("Saved Placement Process:", processDescription);
          }}
          className="space-y-6"
        >
          <div className="space-y-4">
            {[
              { key: "prePlacementTraining", label: "Pre-Placement Training" },
              { key: "companyRegistration", label: "Company Registration" },
              { key: "selectionProcess", label: "Selection Process" },
              { key: "offerAcceptance", label: "Offer & Acceptance" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {label}
                </label>
                <div className="relative">
                  <textarea
                    value={
                      processDescription[key as keyof typeof processDescription]
                    }
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value.length <= 500) {
                        setProcessDescription((prev) => ({
                          ...prev,
                          [key]: value,
                        }));
                      }
                    }}
                    rows={4}
                    maxLength={500}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Describe the ${label}...`}
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-gray-500">
                    {
                      processDescription[key as keyof typeof processDescription]
                        ?.length
                    }
                    /500
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
            >
              Save Placement Process
            </button>
          </div>
        </form>
      </div>

      {/* Top Recruiters Section */}
      {/* (leave as-is, commented) */}

      {/* Add/Edit Company Dialog */}
      {/* <AddPlacementCompanyDialog
        isOpen={isCompanyDialogOpen}
        onClose={() => {
          setIsCompanyDialogOpen(false);
          setEditingCompany(null);
          setError(null);
        }}
        onSave={handleAddCompany}
        initialData={editingCompany || undefined}
        error={error}
      /> */}

      {/* Add/Edit Statistics Dialog */}
      {/* <AddPlacementStatsDialog
        isOpen={isStatsDialogOpen}
        onClose={() => {
          setIsStatsDialogOpen(false);
          setEditingStats(null);
        }}
        onSave={handleAddStats}
        initialData={editingStats || undefined}
        error={error}
      /> */}

      {/* Delete Confirmation Dialog */}
      {/* <Dialog
        open={!!deleteConfirmation}
        onClose={() => setDeleteConfirmation(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm w-full bg-white rounded-xl shadow-lg">
            <div className="p-6">
              <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
                Confirm Delete
              </Dialog.Title>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete {deleteConfirmation?.name}? This
                action cannot be undone.
              </p>
              <div className="flex items-center justify-end gap-4">
                <button
                  onClick={() => setDeleteConfirmation(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  Delete
                </button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog> */}
    </div>
  );
}
