// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import React, { useState, useRef, useEffect } from "react";
// import {
//   StatutoryDocument,
//   DOCUMENT_TYPES,
//   REQUIRED_DOCUMENTS,
// } from "@/types/business";
// import { Document, Page, pdfjs } from "react-pdf";
// import "react-pdf/dist/esm/Page/AnnotationLayer.css";
// import "react-pdf/dist/esm/Page/TextLayer.css";
// import { FileIcon, Trash2 } from "lucide-react";
// import Image from "next/image";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// import {
//   updateStatutoryProfile,
//   uploadStatutoryDocument,
//   deleteStatutoryDocument,
// } from "@/store/slices/organizationSlice";

// export default function StatutoryProfile() {
//   const registrationDetails = useAppSelector(
//     (state) => state?.organization?.profile?.registrationDetails
//   );
//   const licenseInformation = useAppSelector(
//     (state) => state?.organization?.profile?.licenseInformation
//   );

//   const [formData, setFormData] = useState({
//     CIN: registrationDetails?.CIN || "",
//     PAN: registrationDetails?.PAN || "",
//     GST: registrationDetails?.GST || "",
//     TAN: registrationDetails?.TAN || "",
//     tradeLicenseNumber: licenseInformation?.tradeLicenseNumber || "",
//     licenseExpiryDate: licenseInformation?.licenseExpiryDate || "",
//     MSMERegistrationNumber: licenseInformation?.MSMERegistrationNumber || "",
//     importExportCode: licenseInformation?.importExportCode || "",
//   });
//   useEffect(() => {
//     setFormData({
//       CIN: registrationDetails?.CIN || "",
//       PAN: registrationDetails?.PAN || "",
//       GST: registrationDetails?.GST || "",
//       TAN: registrationDetails?.TAN || "",
//       tradeLicenseNumber: licenseInformation?.tradeLicenseNumber || "",
//       licenseExpiryDate: licenseInformation?.licenseExpiryDate || "",
//       MSMERegistrationNumber: licenseInformation?.MSMERegistrationNumber || "",
//       importExportCode: licenseInformation?.importExportCode || "",
//     });
//   }, [registrationDetails, licenseInformation]);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const payload = { ...formData }; // Add userId to the payload
//     dispatch(updateStatutoryProfile(payload));
//     console.log("Payload:", payload);
//   };

//   const [selectedType, setSelectedType] = useState<string>("gst");
//   const [documents, setDocuments] = useState<StatutoryDocument[]>([]);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const requiredDocuments = useAppSelector(
//     (state) => state?.organization?.profile?.requiredDocuments || []
//   );
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
//     const mapped = requiredDocuments.map(
//       (doc: {
//         _id: string;
//         documentType: string;
//         fileName: string;
//         fileUrl: string;
//         uploadedAt: string;
//       }) => ({
//         id: doc._id,
//         documentType: doc.documentType,
//         name: doc.fileName,
//         url: doc.fileUrl,
//         uploadDate: doc.uploadedAt,
//         status: "verified",
//       })
//     );
//     setDocuments(mapped);
//   }, [registrationDetails, requiredDocuments]);

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setSelectedFile(e.target.files[0]);
//     }
//   };

//   const handleUpload = () => {
//     if (selectedFile) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const newDoc: StatutoryDocument = {
//           id: Math.random().toString(36).substr(2, 9),
//           documentType: selectedType,
//           name: selectedFile.name,
//           url: e.target?.result as string,
//           uploadDate: new Date().toISOString(),
//           status: "pending",
//         };
//         setDocuments((prev) => [...prev, newDoc]);
//         setSelectedFile(null);
//         if (fileInputRef.current) fileInputRef.current.value = "";
//       };
//       reader.readAsDataURL(selectedFile);
//       dispatch(
//         uploadStatutoryDocument({
//           file: selectedFile,
//           documentType: selectedType,
//         })
//       );
//     }
//   };

//   const removeDocument = (documentType: string) => {
//     setDocuments((docs) =>
//       docs.filter((doc) => doc.documentType !== documentType)
//     );
//     dispatch(deleteStatutoryDocument({ documentType }));
//   };

//   const onDocumentLoadError = (error: Error) => {
//     console.error("Failed to load PDF document:", error);
//   };

//   const renderDocumentPreview = (document: StatutoryDocument) => {
//     const isImage = document.url.match(/^data:image\//i);
//     const isPdf =
//       document.url.match(/^data:application\/pdf/i) ||
//       document.url.endsWith(".pdf");

//     if (isImage) {
//       return (
//         <div className="relative w-full h-48">
//           <Image
//             src={document.url}
//             alt={document.name}
//             className="w-full h-full object-cover rounded-lg"
//             onError={(e) => {
//               const target = e.target as HTMLImageElement;
//               target.src = "/images/dashboard/placeholders/document.png";
//             }}
//             fill
//           />
//         </div>
//       );
//     }

//     if (isPdf) {
//       return (
//         <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
//           <Document
//             file={document.url}
//             loading={
//               <div className="flex items-center justify-center h-full">
//                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
//               </div>
//             }
//             error={
//               <div className="flex items-center justify-center h-full text-red-500">
//                 Failed to load PDF
//               </div>
//             }
//             onLoadError={onDocumentLoadError}
//             className="w-full h-full flex items-center justify-center"
//           >
//             <Page
//               pageNumber={1}
//               width={200}
//               renderTextLayer={false}
//               renderAnnotationLayer={false}
//               className="mx-auto"
//             />
//           </Document>
//         </div>
//       );
//     }

//     return (
//       <div className="relative w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
//         <div className="text-center">
//           <FileIcon className="w-12 h-12 mx-auto text-gray-400" />
//           <p className="mt-2 text-sm text-gray-500">{document.name}</p>
//         </div>
//       </div>
//     );
//   };
//   return (
//     <>
//       <form className="space-y-8" onSubmit={handleSubmit}>
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-6">
//             Registration Details
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label
//                 htmlFor="PAN"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 PAN Number<span className="text-red-500 ml-1">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="PAN"
//                 value={formData.PAN}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter PAN number"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 10-character Permanent Account Number
//               </p>
//             </div>
//             <div>
//               <label
//                 htmlFor="GST"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 GST Number
//               </label>
//               <input
//                 type="text"
//                 id="GST"
//                 value={formData.GST}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter GST number"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 15-digit GST Identification Number
//               </p>
//             </div>

//             <div>
//               <label
//                 htmlFor="CIN"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 CIN / Organization Registration Number
//               </label>
//               <input
//                 type="text"
//                 id="CIN"
//                 value={formData.CIN}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter CIN"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 21-digit Corporate Identity Number
//               </p>
//             </div>

//             <div>
//               <label
//                 htmlFor="TAN"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 TAN Number
//               </label>
//               <input
//                 type="text"
//                 id="TAN"
//                 value={formData.TAN}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter TAN number"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 10-character Tax Deduction Account Number
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-6">
//             License Information
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label
//                 htmlFor="tradeLicenseNumber"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Trade License Number
//               </label>
//               <input
//                 type="text"
//                 id="tradeLicenseNumber"
//                 value={formData.tradeLicenseNumber}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter trade license number"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 Valid trade license number
//               </p>
//             </div>

//             <div>
//               <label
//                 htmlFor="licenseExpiryDate"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 License Expiry Date
//               </label>
//               <input
//                 type="date"
//                 id="licenseExpiryDate"
//                 value={
//                   formData?.licenseExpiryDate
//                     ? new Date(formData.licenseExpiryDate)
//                         .toISOString()
//                         .split("T")[0]
//                     : ""
//                 }
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 Date when current license expires
//               </p>
//             </div>

//             <div>
//               <label
//                 htmlFor="MSMERegistrationNumber"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 MSME Registration Number
//               </label>
//               <input
//                 type="text"
//                 id="MSMERegistrationNumber"
//                 value={formData.MSMERegistrationNumber}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter MSME registration number"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 MSME registration number
//               </p>
//             </div>

//             <div>
//               <label
//                 htmlFor="importExportCode"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Import Export Code
//               </label>
//               <input
//                 type="text"
//                 id="importExportCode"
//                 value={formData.importExportCode}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                 placeholder="Enter import export code"
//               />
//               <p className="mt-1 text-xs text-gray-500">
//                 IEC for international trade
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//           >
//             Save Changes
//           </button>
//         </div>
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-6">
//             Required Documents
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {REQUIRED_DOCUMENTS.map((category: any, index: any) => (
//               <div key={index} className="space-y-3">
//                 <h3 className="text-sm font-medium text-gray-900">
//                   {category.category}
//                 </h3>
//                 <div className="bg-gray-50 rounded-lg p-4">
//                   <ul className="space-y-2">
//                     {category.documents.map((doc: any, docIndex: any) => (
//                       <li key={docIndex} className="flex items-center text-sm">
//                         <label className="ml-2 flex items-center">
//                           <svg
//                             className="w-5 h-5 text-gray-400 mr-2"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth="2"
//                               d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                             />
//                           </svg>
//                           {doc}
//                         </label>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </form>
//       <div className="py-4">
//         <div className="py-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label
//                 htmlFor="documentType"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Select Document Type
//               </label>
//               <select
//                 id="documentType"
//                 value={selectedType}
//                 onChange={(e) => setSelectedType(e.target.value)}
//                 className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm"
//               >
//                 {DOCUMENT_TYPES.map((type) => (
//                   <option key={type.value} value={type.value}>
//                     {type.label}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label
//                 htmlFor="fileInput"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 Choose File
//               </label>
//               <input
//                 type="file"
//                 id="fileInput"
//                 ref={fileInputRef}
//                 onChange={handleFileSelect}
//                 accept=".pdf,.jpg,.jpeg,.png"
//                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//               />
//             </div>

//             <div className="flex items-end">
//               <button
//                 type="button"
//                 onClick={handleUpload}
//                 disabled={!selectedFile}
//                 className="w-full px-4 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Upload Document
//               </button>
//             </div>
//           </div>
//         </div>
//         {documents.length > 0 && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {documents.map((doc) => (
//               <div
//                 key={doc.id}
//                 className="bg-white rounded-lg shadow-sm p-4 space-y-4 hover:shadow-md"
//               >
//                 {renderDocumentPreview(doc)}
//                 <div className="flex items-center justify-between">
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-medium text-gray-900 truncate">
//                       {doc.name}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       {doc.status === "verified"
//                         ? "Verified"
//                         : "Pending Verification"}
//                     </p>
//                     <p className="text-xs text-gray-400 mt-1">
//                       Uploaded on{" "}
//                       {doc.uploadDate
//                         ? new Date(doc.uploadDate).toLocaleDateString()
//                         : "Unknown Date"}
//                     </p>
//                   </div>
//                   <button
//                     onClick={() => removeDocument(doc.documentType)}
//                     className="ml-4 p-2 text-gray-400 hover:text-red-500"
//                   >
//                     <Trash2 className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  StatutoryDocument,
  DOCUMENT_TYPES,
  REQUIRED_DOCUMENTS,
} from "@/types/business";
import { Document, Page, pdfjs } from "react-pdf";
import { FileIcon, Trash2 } from "lucide-react";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  updateStatutoryProfile,
  uploadStatutoryDocument,
  deleteStatutoryDocument,
} from "@/store/slices/organizationSlice";

export default function StatutoryProfile() {
  const registrationDetails = useAppSelector(
    (state) => state?.organization?.profile?.registrationDetails
  );
  const licenseInformation = useAppSelector(
    (state) => state?.organization?.profile?.licenseInformation
  );

  const [formData, setFormData] = useState({
    CIN: registrationDetails?.CIN || "",
    PAN: registrationDetails?.PAN || "",
    GST: registrationDetails?.GST || "",
    TAN: registrationDetails?.TAN || "",
    tradeLicenseNumber: licenseInformation?.tradeLicenseNumber || "",
    licenseExpiryDate: licenseInformation?.licenseExpiryDate || "",
    MSMERegistrationNumber: licenseInformation?.MSMERegistrationNumber || "",
    importExportCode: licenseInformation?.importExportCode || "",
  });
  useEffect(() => {
    setFormData({
      CIN: registrationDetails?.CIN || "",
      PAN: registrationDetails?.PAN || "",
      GST: registrationDetails?.GST || "",
      TAN: registrationDetails?.TAN || "",
      tradeLicenseNumber: licenseInformation?.tradeLicenseNumber || "",
      licenseExpiryDate: licenseInformation?.licenseExpiryDate || "",
      MSMERegistrationNumber: licenseInformation?.MSMERegistrationNumber || "",
      importExportCode: licenseInformation?.importExportCode || "",
    });
  }, [registrationDetails, licenseInformation]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...formData }; // Add userId to the payload
    dispatch(updateStatutoryProfile(payload));
    console.log("Payload:", payload);
  };

  const [selectedType, setSelectedType] = useState<string>("gst");
  const [documents, setDocuments] = useState<StatutoryDocument[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const requiredDocuments = useAppSelector(
    (state) => state?.organization?.profile?.requiredDocuments || []
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
    const mapped = requiredDocuments.map(
      (doc: {
        _id: string;
        documentType: string;
        fileName: string;
        fileUrl: string;
        uploadedAt: string;
      }) => ({
        id: doc._id,
        documentType: doc.documentType,
        name: doc.fileName,
        url: doc.fileUrl,
        uploadDate: doc.uploadedAt,
        status: "verified",
      })
    );
    setDocuments(mapped);
  }, [registrationDetails, requiredDocuments]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newDoc: StatutoryDocument = {
          id: Math.random().toString(36).substr(2, 9),
          documentType: selectedType,
          name: selectedFile.name,
          url: e.target?.result as string,
          uploadDate: new Date().toISOString(),
          status: "pending",
        };
        setDocuments((prev) => [...prev, newDoc]);
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      };
      reader.readAsDataURL(selectedFile);
      dispatch(
        uploadStatutoryDocument({
          file: selectedFile,
          documentType: selectedType,
        })
      );
    }
  };

  const removeDocument = (documentType: string) => {
    setDocuments((docs) =>
      docs.filter((doc) => doc.documentType !== documentType)
    );
    dispatch(deleteStatutoryDocument({ documentType }));
  };

  const onDocumentLoadError = (error: Error) => {
    console.error("Failed to load PDF document:", error);
  };

  const renderDocumentPreview = (document: StatutoryDocument) => {
    const isImage = document.url.match(/^data:image\//i);
    const isPdf =
      document.url.match(/^data:application\/pdf/i) ||
      document.url.endsWith(".pdf");

    if (isImage) {
      return (
        <div className="relative w-full h-48">
          <Image
            src={document.url}
            alt={document.name}
            className="w-full h-full object-cover rounded-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/images/dashboard/placeholders/document.png";
            }}
            fill
          />
        </div>
      );
    }

    if (isPdf) {
      return (
        <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
          <Document
            file={document.url}
            loading={
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              </div>
            }
            error={
              <div className="flex items-center justify-center h-full text-red-500">
                Failed to load PDF
              </div>
            }
            onLoadError={onDocumentLoadError}
            className="w-full h-full flex items-center justify-center"
          >
            <Page
              pageNumber={1}
              width={200}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="mx-auto"
            />
          </Document>
        </div>
      );
    }

    return (
      <div className="relative w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <FileIcon className="w-12 h-12 mx-auto text-gray-400" />
          <p className="mt-2 text-sm text-gray-500">{document.name}</p>
        </div>
      </div>
    );
  };
  return (
    <>
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Registration Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="PAN"
                className="block text-sm font-medium text-gray-700"
              >
                PAN Number<span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type="text"
                id="PAN"
                value={formData.PAN}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter PAN number"
              />
              <p className="mt-1 text-xs text-gray-500">
                10-character Permanent Account Number
              </p>
            </div>
            <div>
              <label
                htmlFor="GST"
                className="block text-sm font-medium text-gray-700"
              >
                GST Number
              </label>
              <input
                type="text"
                id="GST"
                value={formData.GST}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter GST number"
              />
              <p className="mt-1 text-xs text-gray-500">
                15-digit GST Identification Number
              </p>
            </div>

            <div>
              <label
                htmlFor="CIN"
                className="block text-sm font-medium text-gray-700"
              >
                CIN / Organization Registration Number
              </label>
              <input
                type="text"
                id="CIN"
                value={formData.CIN}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter CIN"
              />
              <p className="mt-1 text-xs text-gray-500">
                21-digit Corporate Identity Number
              </p>
            </div>

            <div>
              <label
                htmlFor="TAN"
                className="block text-sm font-medium text-gray-700"
              >
                TAN Number
              </label>
              <input
                type="text"
                id="TAN"
                value={formData.TAN}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter TAN number"
              />
              <p className="mt-1 text-xs text-gray-500">
                10-character Tax Deduction Account Number
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            License Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="tradeLicenseNumber"
                className="block text-sm font-medium text-gray-700"
              >
                Trade License Number
              </label>
              <input
                type="text"
                id="tradeLicenseNumber"
                value={formData.tradeLicenseNumber}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter trade license number"
              />
              <p className="mt-1 text-xs text-gray-500">
                Valid trade license number
              </p>
            </div>

            <div>
              <label
                htmlFor="licenseExpiryDate"
                className="block text-sm font-medium text-gray-700"
              >
                License Expiry Date
              </label>
              <input
                type="date"
                id="licenseExpiryDate"
                value={
                  formData?.licenseExpiryDate
                    ? new Date(formData.licenseExpiryDate)
                        .toISOString()
                        .split("T")[0]
                    : ""
                }
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
              />
              <p className="mt-1 text-xs text-gray-500">
                Date when current license expires
              </p>
            </div>

            <div>
              <label
                htmlFor="MSMERegistrationNumber"
                className="block text-sm font-medium text-gray-700"
              >
                MSME Registration Number
              </label>
              <input
                type="text"
                id="MSMERegistrationNumber"
                value={formData.MSMERegistrationNumber}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter MSME registration number"
              />
              <p className="mt-1 text-xs text-gray-500">
                MSME registration number
              </p>
            </div>

            <div>
              <label
                htmlFor="importExportCode"
                className="block text-sm font-medium text-gray-700"
              >
                Import Export Code
              </label>
              <input
                type="text"
                id="importExportCode"
                value={formData.importExportCode}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                placeholder="Enter import export code"
              />
              <p className="mt-1 text-xs text-gray-500">
                IEC for international trade
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save Changes
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Required Documents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REQUIRED_DOCUMENTS.map((category: any, index: any) => (
              <div key={index} className="space-y-3">
                <h3 className="text-sm font-medium text-gray-900">
                  {category.category}
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <ul className="space-y-2">
                    {category.documents.map((doc: any, docIndex: any) => (
                      <li key={docIndex} className="flex items-center text-sm">
                        <label className="ml-2 flex items-center">
                          <svg
                            className="w-5 h-5 text-gray-400 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          {doc}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
      <div className="py-4">
        <div className="py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="documentType"
                className="block text-sm font-medium text-gray-700"
              >
                Select Document Type
              </label>
              <select
                id="documentType"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm"
              >
                {DOCUMENT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="fileInput"
                className="block text-sm font-medium text-gray-700"
              >
                Choose File
              </label>
              <input
                type="file"
                id="fileInput"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".pdf,.jpg,.jpeg,.png"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={handleUpload}
                disabled={!selectedFile}
                className="w-full px-4 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Upload Document
              </button>
            </div>
          </div>
        </div>
        {documents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-lg shadow-sm p-4 space-y-4 hover:shadow-md"
              >
                {renderDocumentPreview(doc)}
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {doc.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {doc.status === "verified"
                        ? "Verified"
                        : "Pending Verification"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Uploaded on{" "}
                      {doc.uploadDate
                        ? new Date(doc.uploadDate).toLocaleDateString()
                        : "Unknown Date"}
                    </p>
                  </div>
                  <button
                    onClick={() => removeDocument(doc.documentType)}
                    className="ml-4 p-2 text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
