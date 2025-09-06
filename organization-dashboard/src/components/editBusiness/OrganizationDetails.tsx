// "use client";

// import React, { useState, KeyboardEvent, useEffect } from "react";
// import {
//   CompanySize,
//   OrganizationBasicInfo,
//   OrganizationContactInfo,
//   OrganizationDetailsInterface,
// } from "@/types/business";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// import { updateOrganizationDetail } from "@/store/slices/organizationSlice";
// import Link from "next/link";
// const ORGANIZATION_TYPES = [
//   "School",
//   "College",
//   "University",
//   "Educational Institute",
//   "Self Employed",
//   "Sole Proprietorship",
//   "Partnership",
//   "LLP",
//   "Private Company",
//   "Public Company",
//   "Government Organization",
//   "Non-Profit Organization",
//   "Trust",
//   "NGO",
//   "Other",
// ] as const;

// const COMPANY_SIZES: CompanySize[] = [
//   "1-10",
//   "11-50",
//   "51-200",
//   "201-500",
//   "501-1000",
//   "1001-5000",
//   "5001-10000",
//   "10000+",
// ];

// export default function OrganizationDetails() {
//   const dispatch = useAppDispatch();
//   const organizationDetails = useAppSelector(
//     (state) => state?.organization?.profile?.organizationDetails
//   );
//   const specialities = useAppSelector(
//     (state) => state?.organization?.profile?.specialities
//   );
//   const contactInformation = useAppSelector(
//     (state) => state?.organization?.profile?.contactInformation
//   );
//   const locations = useAppSelector(
//     (state) => state?.organization?.profile?.locations
//   );
//   console.log(locations);
//   const [details, setDetails] = useState<OrganizationDetailsInterface>({
//     organizationDetails: {
//       organizationType: "Private Limited",
//       industry: "",
//       foundedYear: new Date().getFullYear(),
//       companySize: "1-10",
//       overview: "",
//     },
//     specialities: [],
//     contactInformation: {
//       phoneNumber: {
//         countryCode: "+91",
//         number: "",
//       },
//       email: "",
//     },
//   });
//   useEffect(() => {
//     if (organizationDetails) {
//       setDetails({
//         organizationDetails: {
//           organizationType: organizationDetails.organizationType,
//           industry: organizationDetails.industry,
//           foundedYear: organizationDetails.foundedYear,
//           companySize: organizationDetails.companySize,
//           overview: organizationDetails.overview,
//         },
//         specialities: specialities,
//         contactInformation: contactInformation,
//       });
//     }
//   }, [organizationDetails, contactInformation, specialities]);
//   const [newSpeciality, setNewSpeciality] = useState("");
//   const [newIndustry, setNewIndustry] = useState("");
//   const [industries, setIndustries] = useState<string[]>([]);

//   const handleBasicInfoChange = (
//     field: keyof OrganizationBasicInfo,
//     value: string | number
//   ) => {
//     setDetails((prev) => ({
//       ...prev,
//       organizationDetails: {
//         ...prev.organizationDetails,
//         [field]: value,
//       },
//     }));
//   };

//   const handleContactInfoChange = (
//     field: keyof OrganizationContactInfo,
//     value: string
//   ) => {
//     setDetails((prev) => ({
//       ...prev,
//       contactInfo: {
//         ...prev.contactInformation,
//         [field]: value,
//       },
//     }));
//   };

//   const handlePhoneChange = (type: "countryCode" | "number", value: string) => {
//     setDetails((prev) => ({
//       ...prev,
//       contactInformation: {
//         ...prev.contactInformation,
//         phoneNumber: {
//           ...prev.contactInformation.phoneNumber,
//           [type]: value,
//         },
//       },
//     }));
//   };

//   const handleIndustryKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter" && newIndustry.trim()) {
//       e.preventDefault();
//       if (!industries.includes(newIndustry.trim())) {
//         const updated = [...industries, newIndustry.trim()];
//         setIndustries(updated);
//         setDetails((prev) => ({
//           ...prev,
//           organizationDetails: {
//             ...prev.organizationDetails,
//             industry: updated.join(", "),
//           },
//         }));
//       }
//       setNewIndustry("");
//     } else if (e.key === "Backspace" && !newIndustry && industries.length > 0) {
//       e.preventDefault();
//       const updated = industries.slice(0, -1);
//       setIndustries(updated);
//       setDetails((prev) => ({
//         ...prev,
//         organizationDetails: {
//           ...prev.organizationDetails,
//           industry: updated.join(", "),
//         },
//       }));
//     }
//   };

//   const removeIndustry = (index: number) => {
//     const updated = industries.filter((_, i) => i !== index);
//     setIndustries(updated);
//     setDetails((prev) => ({
//       ...prev,
//       organizationDetails: {
//         ...prev.organizationDetails,
//         industry: updated.join(", "),
//       },
//     }));
//   };

//   const handleSpecialityKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter" && newSpeciality.trim()) {
//       e.preventDefault();
//       if (!details.specialities.includes(newSpeciality.trim())) {
//         setDetails((prev) => ({
//           ...prev,
//           specialities: [...prev.specialities, newSpeciality.trim()],
//         }));
//       }
//       setNewSpeciality("");
//     }
//   };

//   const removeSpeciality = (index: number) => {
//     setDetails((prev) => ({
//       ...prev,
//       specialities: prev.specialities.filter((_, i) => i !== index),
//     }));
//   };

//   const handleSubmit = () => {
//     console.log("🚀 Final Payload:", details);
//     dispatch(updateOrganizationDetail(details));
//   };

//   return (
//     <div className="space-y-8">
//       {/* -- ALL YOUR JSX CONTENT EXACTLY AS IS -- */}
//       {/* -- Paste your earlier JSX here: inputs for organizationType, industry, company size, etc. -- */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//         <h2 className="text-lg font-medium text-gray-900 mb-6">
//           Basic Information
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Business Type */}
//           <div>
//             <label
//               htmlFor="organizationType"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Organization Type
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <select
//               id="organizationType"
//               className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//               value={details.organizationDetails.organizationType}
//               onChange={(e) =>
//                 handleBasicInfoChange("organizationType", e.target.value)
//               }
//             >
//               {ORGANIZATION_TYPES.map((type) => (
//                 <option key={type} value={type}>
//                   {type}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Industry */}
//           <div>
//             <label
//               htmlFor="industry"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Industry
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <div className="mt-1">
//               <div className="relative">
//                 <div className="flex flex-wrap gap-2 p-2 min-h-[44px] border border-gray-300 rounded-lg bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
//                   {industries.map((industry, index) => (
//                     <div
//                       key={index}
//                       className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full"
//                     >
//                       <span>{industry}</span>
//                       <button
//                         type="button"
//                         onClick={() => removeIndustry(index)}
//                         className="text-blue-500 hover:text-blue-700"
//                       >
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M6 18L18 6M6 6l12 12"
//                           />
//                         </svg>
//                       </button>
//                     </div>
//                   ))}
//                   <input
//                     type="text"
//                     id="industry"
//                     className="flex-1 min-w-[120px] border-0 ps-2 focus:ring-0 text-gray-900 placeholder-gray-500 bg-transparent"
//                     placeholder={
//                       industries.length === 0
//                         ? "Enter industry and press Enter"
//                         : ""
//                     }
//                     value={newIndustry}
//                     onChange={(e) => setNewIndustry(e.target.value)}
//                     onKeyDown={handleIndustryKeyDown}
//                   />
//                 </div>
//               </div>
//               <p className="mt-1 text-xs text-gray-500">
//                 Press Enter to add an industry, Backspace to remove the last one
//               </p>
//             </div>
//           </div>

//           {/* Founded Year */}
//           <div>
//             <label
//               htmlFor="foundedYear"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Founded Year
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <input
//               type="number"
//               id="foundedYear"
//               min="1800"
//               max={new Date().getFullYear()}
//               className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//               value={details.organizationDetails.foundedYear || ""}
//               onChange={(e) =>
//                 handleBasicInfoChange("foundedYear", parseInt(e.target.value))
//               }
//             />
//           </div>

//           {/* Company Size */}
//           <div>
//             <label
//               htmlFor="companySize"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Organization Size
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <select
//               id="companySize"
//               className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//               value={details.organizationDetails.companySize}
//               onChange={(e) =>
//                 handleBasicInfoChange(
//                   "companySize",
//                   e.target.value as CompanySize
//                 )
//               }
//             >
//               {COMPANY_SIZES.map((size) => (
//                 <option key={size} value={size}>
//                   {size} Staff Members
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Business Overview */}
//           <div className="md:col-span-2">
//             <label
//               htmlFor="overview"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Organization Overview
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <div className="mt-1 relative">
//               <textarea
//                 id="overview"
//                 rows={6}
//                 className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Provide a detailed description of your organization, including your mission, vision, and what makes your organization unique..."
//                 value={details.organizationDetails.overview}
//                 onChange={(e) =>
//                   handleBasicInfoChange("overview", e.target.value)
//                 }
//               />
//               <div className="absolute bottom-3 right-3">
//                 <span
//                   className={`text-xs ${
//                     details?.organizationDetails?.overview?.length >= 1000
//                       ? "text-red-500"
//                       : "text-gray-500"
//                   }`}
//                 >
//                   {details?.organizationDetails?.overview?.length}/1000
//                 </span>
//               </div>
//             </div>
//             <p className="mt-1 text-xs text-gray-500">
//               Write a comprehensive overview of your organization (maximum 1000
//               characters)
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Specialities */}
// <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//   <h2 className="text-lg font-medium text-gray-900 mb-6">Specialities</h2>
//   <div className="space-y-4">
//     <div className="flex gap-4">
//       <input
//         type="text"
//         className="flex-1 rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//         placeholder="Add a speciality (press Enter to add)"
//         value={newSpeciality}
//         onChange={(e) => setNewSpeciality(e.target.value)}
//         onKeyDown={handleSpecialityKeyDown}
//       />
//       <button
//         type="button"
//         onClick={() => {
//           if (
//             newSpeciality.trim() &&
//             !details.specialities.includes(newSpeciality.trim())
//           ) {
//             setDetails((prev) => ({
//               ...prev,
//               specialities: [...prev.specialities, newSpeciality.trim()],
//             }));
//             setNewSpeciality("");
//           }
//         }}
//         className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
//       >
//         Add
//       </button>
//     </div>

//     {/* Specialities List */}
//     <div className="flex flex-wrap gap-2">
//       {details.specialities.map((speciality, index) => (
//         <div
//           key={index}
//           className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full"
//         >
//           <span>{speciality}</span>
//           <button
//             type="button"
//             onClick={() => removeSpeciality(index)}
//             className="text-blue-500 hover:text-blue-700"
//           >
//             <svg
//               className="w-4 h-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>
//       ))}
//     </div>
//   </div>
// </div>

// {/* Contact Information */}
// <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//   <h2 className="text-lg font-medium text-gray-900 mb-6">
//     Contact Information
//   </h2>

//   {/* Primary Address */}
//   <div className="mb-6">
//     <div className="flex items-center justify-between mb-2">
//       <label className="block text-sm font-medium text-gray-700">
//         Organization Address
//         <span className="text-red-500 ml-1">*</span>
//       </label>
//       <Link
//         href="/locations"
//         className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//       >
//         Edit Address
//       </Link>
//     </div>
//     {details.contactInformation.primaryAddress ? (
//       <div className="p-4 bg-gray-50 rounded-lg">
//         <p className="text-sm text-gray-600">
//           {details.contactInformation.primaryAddress.street},{" "}
//           {details.contactInformation.primaryAddress.city},{" "}
//           {details.contactInformation.primaryAddress.state},{" "}
//           {details.contactInformation.primaryAddress.country} -
//           {details.contactInformation.primaryAddress.postalCode}
//         </p>
//       </div>
//     ) : (
//       <div className="p-4 bg-gray-50 rounded-lg">
//         <p className="text-sm text-gray-500">
//           Please set a primary address in Locations
//         </p>
//       </div>
//     )}
//   </div>

//   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//     {/* Website */}
//     <div>
//       <label
//         htmlFor="website"
//         className="block text-sm font-medium text-gray-700"
//       >
//         Website
//       </label>
//       <input
//         type="url"
//         id="website"
//         className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//         placeholder="https://example.com"
//         value={details.contactInformation.website || ""}
//         onChange={(e) =>
//           handleContactInfoChange("website", e.target.value)
//         }
//       />
//     </div>

//     {/* Phone Number */}
//     <div>
//       <label
//         htmlFor="phone"
//         className="block text-sm font-medium text-gray-700"
//       >
//         Contact Number
//         <span className="text-red-500 ml-1">*</span>
//       </label>
//       <div className="mt-1 flex gap-2">
//         <input
//           type="text"
//           className="w-20 rounded-lg border border-gray-300 px-3 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//           placeholder="+91"
//           value={details.contactInformation.phoneNumber.countryCode}
//           onChange={(e) =>
//             handlePhoneChange("countryCode", e.target.value)
//           }
//         />
//         <input
//           type="tel"
//           id="phone"
//           className="flex-1 rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//           placeholder="Phone number"
//           value={details.contactInformation.phoneNumber.number}
//           onChange={(e) => handlePhoneChange("number", e.target.value)}
//         />
//       </div>
//     </div>

//     {/* Email */}
//     <div>
//       <label
//         htmlFor="email"
//         className="block text-sm font-medium text-gray-700"
//       >
//         Email ID
//         <span className="text-red-500 ml-1">*</span>
//       </label>
//       <input
//         type="email"
//         id="email"
//         className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//         placeholder="contact@example.com"
//         value={details.contactInformation.email}
//         onChange={(e) => handleContactInfoChange("email", e.target.value)}
//       />
//     </div>
//   </div>
// </div>

// {/* -- Bottom Action Buttons -- */}
// <div className="flex items-center justify-end gap-4">
//   <button
//     type="button"
//     className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//   >
//     Cancel
//   </button>
//   <button
//     type="button"
//     onClick={handleSubmit}
//     className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
//   >
//     Save Changes
//   </button>
// </div>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect, KeyboardEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { updateOrganizationDetail } from "@/store/slices/organizationSlice";
import Link from "next/link";
import {
  Address,
  CompanySize,
  OrganizationBasicInfo,
  OrganizationContactInfo,
  OrganizationDetailsInterface,
} from "@/types/business";

const ORGANIZATION_TYPES = [
  "School",
  "College",
  "University",
  "Educational Institute",
  "Self Employed",
  "Sole Proprietorship",
  "Partnership",
  "LLP",
  "Private Company",
  "Public Company",
  "Government Organization",
  "Non-Profit Organization",
  "Trust",
  "NGO",
  "Other",
] as const;

const COMPANY_SIZES: CompanySize[] = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1001-5000",
  "5001-10000",
  "10000+",
];

export default function OrganizationDetails() {
  const dispatch = useAppDispatch();
  const organizationDetails = useAppSelector(
    (state) => state?.organization?.profile?.organizationDetails
  );
  const specialities = useAppSelector(
    (state) => state?.organization?.profile?.specialities
  );
  const contactInformation = useAppSelector(
    (state) => state?.organization?.profile?.contactInformation
  );
  const primaryLocation = useAppSelector((state) =>
    state?.organization?.profile?.locations?.find(
      (location: Address) => location.isPrimary
    )
  );

  const [details, setDetails] = useState<OrganizationDetailsInterface>({
    organizationDetails: {
      organizationType: "Private Limited",
      industry: [],
      foundedYear: new Date().getFullYear(),
      companySize: "1-10",
      overview: "",
    },
    specialities: [],
    contactInformation: {
      primaryLocation: primaryLocation,
      phoneNumber: {
        countryCode: "+91",
        number: "",
      },
      email: "",
    },
  });

  const [newSpeciality, setNewSpeciality] = useState("");
  const [newIndustry, setNewIndustry] = useState("");

  useEffect(() => {
    if (organizationDetails) {
      console.log(organizationDetails);
      setDetails({
        organizationDetails: {
          organizationType: organizationDetails.organizationType ?? "",
          industry: Array.isArray(organizationDetails.industry)
            ? organizationDetails.industry
            : organizationDetails.industry
            ? organizationDetails.industry
                .split(",")
                .map((item: string) => item.trim())
            : [],
          foundedYear:
            organizationDetails.foundedYear ?? new Date().getFullYear(),
          companySize: organizationDetails.companySize ?? "1-10",
          overview: organizationDetails.overview ?? "",
        },
        specialities: specialities || [],
        contactInformation: contactInformation
          ? { ...contactInformation, primaryLocation }
          : {
              primaryLocation: primaryLocation,
              phoneNumber: {
                countryCode: "+91",
                number: "",
              },
              email: "",
            },
      });
    }
  }, [organizationDetails, contactInformation, specialities, primaryLocation]);

  const handleBasicInfoChange = (
    field: keyof OrganizationBasicInfo,
    value: unknown
  ) => {
    setDetails((prev) => ({
      ...prev,
      organizationDetails: {
        ...prev.organizationDetails,
        [field]: value,
      },
    }));
  };

  const handleContactInfoChange = (
    field: keyof OrganizationContactInfo,
    value: string
  ) => {
    setDetails((prev) => ({
      ...prev,
      contactInformation: {
        ...prev.contactInformation,
        [field]: value,
      },
    }));
  };

  const handlePhoneChange = (type: "countryCode" | "number", value: string) => {
    setDetails((prev) => ({
      ...prev,
      contactInformation: {
        ...prev.contactInformation,
        phoneNumber: {
          ...prev.contactInformation.phoneNumber,
          [type]: value,
        },
      },
    }));
  };

  const handleSpecialityKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newSpeciality.trim()) {
      e.preventDefault();
      if (!details.specialities.includes(newSpeciality.trim())) {
        setDetails((prev) => ({
          ...prev,
          specialities: [...prev.specialities, newSpeciality.trim()],
        }));
      }
      setNewSpeciality("");
    }
  };

  const removeSpeciality = (index: number) => {
    setDetails((prev) => ({
      ...prev,
      specialities: prev.specialities.filter((_, i) => i !== index),
    }));
  };

  const handleIndustryKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newIndustry.trim()) {
      e.preventDefault();
      if (!details.organizationDetails.industry.includes(newIndustry.trim())) {
        setDetails((prev) => ({
          ...prev,
          organizationDetails: {
            ...prev.organizationDetails,
            industry: [
              ...prev.organizationDetails.industry,
              newIndustry.trim(),
            ],
          },
        }));
      }
      setNewIndustry("");
    } else if (
      e.key === "Backspace" &&
      !newIndustry &&
      details.organizationDetails.industry.length > 0
    ) {
      e.preventDefault();
      setDetails((prev) => ({
        ...prev,
        organizationDetails: {
          ...prev.organizationDetails,
          industry: prev.organizationDetails.industry.slice(0, -1),
        },
      }));
    }
  };

  const removeIndustry = (index: number) => {
    setDetails((prev) => ({
      ...prev,
      organizationDetails: {
        ...prev.organizationDetails,
        industry: prev.organizationDetails.industry.filter(
          (_, i) => i !== index
        ),
      },
    }));
  };

  const handleSubmit = () => {
    dispatch(updateOrganizationDetail(details));
  };
  console.log("🚀 Final Payload:", details);
  return (
    <div className="space-y-8">
      {/* -- Basic Information Section -- */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">
          Basic Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Organization Type */}
          <div>
            <label
              htmlFor="organizationType"
              className="block text-sm font-medium text-gray-700"
            >
              Organization Type <span className="text-red-500">*</span>
            </label>
            <select
              id="organizationType"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3"
              value={details.organizationDetails.organizationType}
              onChange={(e) =>
                handleBasicInfoChange("organizationType", e.target.value)
              }
            >
              {ORGANIZATION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Industry (Multi-input like Specialities) */}
          <div>
            <label
              htmlFor="industry"
              className="block text-sm font-medium text-gray-700"
            >
              Industry <span className="text-red-500">*</span>
            </label>
            <div className="mt-1 flex flex-wrap gap-2 p-2 border rounded-lg bg-white">
              {details.organizationDetails.industry.map((industry, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full"
                >
                  <span>{industry}</span>
                  <button
                    type="button"
                    onClick={() => removeIndustry(index)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <input
                id="industry"
                type="text"
                className="flex-1 min-w-[120px] border-0 focus:ring-0"
                placeholder="Add Industry (Press Enter)"
                value={newIndustry}
                onChange={(e) => setNewIndustry(e.target.value)}
                onKeyDown={handleIndustryKeyDown}
              />
            </div>
          </div>

          {/* Founded Year */}
          <div>
            <label
              htmlFor="foundedYear"
              className="block text-sm font-medium text-gray-700"
            >
              Founded Year <span className="text-red-500">*</span>
            </label>
            <input
              id="foundedYear"
              type="number"
              min="1800"
              max={new Date().getFullYear()}
              className="mt-1 block w-full rounded-lg border px-4 py-3"
              value={details.organizationDetails.foundedYear || ""}
              onChange={(e) =>
                handleBasicInfoChange("foundedYear", parseInt(e.target.value))
              }
            />
          </div>

          {/* Company Size */}
          <div>
            <label
              htmlFor="companySize"
              className="block text-sm font-medium text-gray-700"
            >
              Organization Size <span className="text-red-500">*</span>
            </label>
            <select
              id="companySize"
              className="mt-1 block w-full rounded-lg border px-4 py-3"
              value={details.organizationDetails.companySize}
              onChange={(e) =>
                handleBasicInfoChange(
                  "companySize",
                  e.target.value as CompanySize
                )
              }
            >
              {COMPANY_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} Staff Members
                </option>
              ))}
            </select>
          </div>

          {/* Overview */}
          <div className="md:col-span-2">
            <label
              htmlFor="overview"
              className="block text-sm font-medium text-gray-700"
            >
              Organization Overview <span className="text-red-500">*</span>
            </label>
            <textarea
              id="overview"
              rows={6}
              maxLength={1000}
              className="block w-full rounded-lg border px-4 py-3"
              value={details.organizationDetails.overview}
              onChange={(e) =>
                handleBasicInfoChange("overview", e.target.value)
              }
              placeholder="Describe your organization, mission, etc."
            />
          </div>
        </div>
      </div>

      {/* ✨ Rest of your code: Specialities, Contact Information, Save Button */}
      {/* Copy exactly like you wrote it for Specialities / Contact / Submit */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Specialities</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <input
              type="text"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
              placeholder="Add a speciality (press Enter to add)"
              value={newSpeciality}
              onChange={(e) => setNewSpeciality(e.target.value)}
              onKeyDown={handleSpecialityKeyDown}
            />
            <button
              type="button"
              onClick={() => {
                if (
                  newSpeciality.trim() &&
                  !details.specialities.includes(newSpeciality.trim())
                ) {
                  setDetails((prev) => ({
                    ...prev,
                    specialities: [...prev.specialities, newSpeciality.trim()],
                  }));
                  setNewSpeciality("");
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
            >
              Add
            </button>
          </div>

          {/* Specialities List */}
          <div className="flex flex-wrap gap-2">
            {details.specialities.map((speciality, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full"
              >
                <span>{speciality}</span>
                <button
                  type="button"
                  onClick={() => removeSpeciality(index)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">
          Contact Information
        </h2>

        {/* Primary Address */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Organization Address
              <span className="text-red-500 ml-1">*</span>
            </label>
            <Link
              href="/locations"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Edit Address
            </Link>
          </div>
          {details.contactInformation.primaryLocation ? (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                {details.contactInformation.primaryLocation.address},{" "}
                {details.contactInformation.primaryLocation.city},{" "}
                {details.contactInformation.primaryLocation.state},
                {details.contactInformation.primaryLocation.country} -
                {details.contactInformation.primaryLocation.zipCode}
              </p>
            </div>
          ) : (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                Please set a primary address in Locations
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Website */}
          <div>
            <label
              htmlFor="website"
              className="block text-sm font-medium text-gray-700"
            >
              Website
            </label>
            <input
              type="url"
              id="website"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
              placeholder="https://example.com"
              value={details.contactInformation.website || ""}
              onChange={(e) =>
                handleContactInfoChange("website", e.target.value)
              }
            />
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Contact Number
              <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                className="w-20 rounded-lg border border-gray-300 px-3 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="+91"
                value={details.contactInformation.phoneNumber.countryCode}
                onChange={(e) =>
                  handlePhoneChange("countryCode", e.target.value)
                }
              />
              <input
                type="tel"
                id="phone"
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Phone number"
                value={details.contactInformation.phoneNumber.number}
                onChange={(e) => handlePhoneChange("number", e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email ID
              <span className="text-red-500 ml-1">*</span>
            </label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
              placeholder="contact@example.com"
              value={details.contactInformation.email}
              onChange={(e) => handleContactInfoChange("email", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* -- Bottom Action Buttons -- */}
      <div className="flex items-center justify-end gap-4">
        <button
          type="button"
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
