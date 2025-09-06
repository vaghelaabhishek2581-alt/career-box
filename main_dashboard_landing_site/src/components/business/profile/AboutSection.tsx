// "use client";

// import MainHeader from "@/components/ui/main-title";
// import React from "react";
// import {
//   FaBuilding,
//   FaIndustry,
//   FaCalendarAlt,
//   FaUsers,
//   FaGlobe,
//   FaFileAlt,
//   FaStar,
// } from "react-icons/fa";

// interface BusinessParameter {
//   label: string;
//   value: string;
//   icon: React.ReactNode;
// }

// interface StatutoryInfo {
//   label: string;
//   value: string;
//   expiry?: string;
// }

// interface AboutSectionProps {
//   about: string;
//   businessType: string;
//   industry: string;
//   foundedYear: string;
//   companySize: string;
//   website: string;
//   cin: string;
//   gst: string;
//   pan: string;
//   tan: string;
//   tradeLicense: string;
//   msme: string;
//   iec: string;
//   specialities: string[];
// }

// export default function AboutSection({
//   about,
//   businessType,
//   industry,
//   foundedYear,
//   companySize,
//   website,
//   cin,
//   gst,
//   pan,
//   tan,
//   tradeLicense,
//   msme,
//   iec,
//   specialities,
// }: AboutSectionProps) {
//   const businessParameters: BusinessParameter[] = [
//     {
//       label: "Business Type",
//       value: businessType,
//       icon: <FaBuilding className="w-5 h-5" />,
//     },
//     {
//       label: "Industry",
//       value: industry,
//       icon: <FaIndustry className="w-5 h-5" />,
//     },
//     {
//       label: "Founded Year",
//       value: foundedYear,
//       icon: <FaCalendarAlt className="w-5 h-5" />,
//     },
//     {
//       label: "Company Size",
//       value: companySize,
//       icon: <FaUsers className="w-5 h-5" />,
//     },
//     { label: "Website", value: website, icon: <FaGlobe className="w-5 h-5" /> },
//   ];

//   const statutoryInfo: StatutoryInfo[] = [
//     { label: "CIN", value: cin },
//     { label: "GST Number", value: gst },
//     { label: "PAN Number", value: pan },
//     { label: "TAN Number", value: tan },
//     {
//       label: "Trade License",
//       value: tradeLicense,
//     },
//     { label: "MSME Registration", value: msme },
//     { label: "Import Export Code", value: iec },
//   ];

//   return (
//     <div className="space-y-8">
//       {/* Business Overview */}
//       <div className="bg-gray-50 rounded-xl p-6 cardStyle">
//         <MainHeader klass="cardHeading" title="Business Overview"></MainHeader>
//         <p className="text-gray-600 leading-relaxed">{about}</p>
//       </div>

//       {/* Business Parameters */}
//       <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
//         <MainHeader
//           klass="cardHeading"
//           title="Business Parameters"
//         ></MainHeader>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {businessParameters.map((param, index) => (
//             <div key={index} className="flex items-start gap-3">
//               <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
//                 {param.icon}
//               </div>
//               <div>
//                 <h3 className="font-medium text-blue-500 text-lg">
//                   {param.label}
//                 </h3>
//                 <p className="text-sm text-gray-600">{param.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Statutory Profile */}
//       <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
//         <MainHeader klass="cardHeading" title="Statutory Profile"></MainHeader>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {statutoryInfo.map((info, index) => (
//             <div key={index} className="flex items-start gap-3">
//               <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
//                 <FaFileAlt className="w-5 h-5" />
//               </div>
//               <div>
//                 <h3 className="font-medium text-blue-500 text-lg">
//                   {info.label}
//                 </h3>
//                 <p className="text-sm text-gray-600">{info.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Specialities */}
//       <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
//         <MainHeader klass="cardHeading" title="Our Specialities"></MainHeader>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {specialities.map((speciality, index) => (
//             <div
//               key={index}
//               className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
//             >
//               <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
//                 <FaStar className="w-4 h-4" />
//               </div>
//               <span className="text-gray-700">{speciality}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import MainHeader from "@/components/ui/main-title";
import React from "react";
import {
  FaBuilding,
  FaIndustry,
  FaCalendarAlt,
  FaUsers,
  FaGlobe,
  FaFileAlt,
  FaStar,
} from "react-icons/fa";

interface BusinessParameter {
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface StatutoryInfo {
  label: string;
  value: string;
}

interface AboutSectionProps {
  about: string;
  businessType: string;
  industry: string;
  foundedYear: string;
  companySize: string;
  website: string;
  cin: string;
  gst: string;
  pan: string;
  tan: string;
  tradeLicense: string;
  msme: string;
  iec: string;
  specialities: string[];
}

export default function AboutSection({
  about,
  businessType,
  industry,
  foundedYear,
  companySize,
  website,
  cin,
  gst,
  pan,
  tan,
  tradeLicense,
  msme,
  iec,
  specialities,
}: AboutSectionProps) {
  const businessParameters: BusinessParameter[] = [
    {
      label: "Business Type",
      value: businessType,
      icon: <FaBuilding className="w-5 h-5" />,
    },
    {
      label: "Industry",
      value: industry,
      icon: <FaIndustry className="w-5 h-5" />,
    },
    {
      label: "Founded Year",
      value: foundedYear,
      icon: <FaCalendarAlt className="w-5 h-5" />,
    },
    {
      label: "Company Size",
      value: companySize,
      icon: <FaUsers className="w-5 h-5" />,
    },
    { label: "Website", value: website, icon: <FaGlobe className="w-5 h-5" /> },
  ].filter((param) => param.value?.trim()); // Only include if value is non-empty

  const statutoryInfo: StatutoryInfo[] = [
    { label: "CIN", value: cin },
    { label: "GST Number", value: gst },
    { label: "PAN Number", value: pan },
    { label: "TAN Number", value: tan },
    { label: "Trade License", value: tradeLicense },
    { label: "MSME Registration", value: msme },
    { label: "Import Export Code", value: iec },
  ].filter((info) => info.value?.trim());

  return (
    <div className="space-y-8">
      {/* Business Overview */}
      {about?.trim() && (
        <div className="bg-gray-50 rounded-xl p-6 cardStyle">
          <MainHeader klass="cardHeading" title="Business Overview" />
          <p className="text-gray-600 leading-relaxed">{about}</p>
        </div>
      )}

      {/* Business Parameters */}
      {businessParameters.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
          <MainHeader klass="cardHeading" title="Business Parameters" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessParameters.map((param, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                  {param.icon}
                </div>
                <div>
                  <h3 className="font-medium text-blue-500 text-lg">
                    {param.label}
                  </h3>
                  <p className="text-sm text-gray-600">{param.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Statutory Profile */}
      {statutoryInfo.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
          <MainHeader klass="cardHeading" title="Statutory Profile" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {statutoryInfo.map((info, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                  <FaFileAlt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium text-blue-500 text-lg">
                    {info.label}
                  </h3>
                  <p className="text-sm text-gray-600">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specialities */}
      {specialities?.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6 cardStyle space-y-4">
          <MainHeader klass="cardHeading" title="Our Specialities" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specialities.map((speciality, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                  <FaStar className="w-4 h-4" />
                </div>
                <span className="text-gray-700">{speciality}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
