// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import React, { useEffect, useState } from "react";
// import { Highlight } from "@/types/business";
// import { updateOrganizationHighlights } from "@/store/slices/organizationSlice";
// import { useAppDispatch, useAppSelector } from "@/store/store";
// // import { Highlight, FeaturedImage } from "@/types/business";

// export default function Highlights() {
//   const [highlights, setHighlights] = useState<Highlight[]>([
//     { title: "", value: "" },
//     { title: "", value: "" },
//     { title: "", value: "" },
//     { title: "", value: "" },
//   ]);
//   const profileHighlights = useAppSelector(
//     (state) => state?.organization?.profile?.highlights
//   );
//   useEffect(() => {
//     if (profileHighlights) {
//       setHighlights(profileHighlights);
//     }
//   }, [profileHighlights]);
//   const dispatch = useAppDispatch();
//   // const [featuredImages, setFeaturedImages] = useState<FeaturedImage[]>([
//   //   { id: "1", url: "", caption: "" },
//   //   { id: "2", url: "", caption: "" },
//   // ]);

//   const handleHighlightChange = (
//     id: string,
//     field: "title" | "value",
//     value: string
//   ) => {
//     setHighlights((prev: any) =>
//       prev.map((h: any) => (h.id === id ? { ...h, [field]: value } : h))
//     );
//   };

//   // const handleImageChange = (
//   //   e: React.ChangeEvent<HTMLInputElement>,
//   //   id: string
//   // ) => {
//   //   if (e.target.files && e.target.files[0]) {
//   //     const file = e.target.files[0];
//   //     const url = URL.createObjectURL(file);
//   //     setFeaturedImages((prev) =>
//   //       prev.map((img) => (img.id === id ? { ...img, url, file } : img))
//   //     );
//   //   }
//   // };

//   // const handleCaptionChange = (id: string, caption: string) => {
//   //   setFeaturedImages((prev) =>
//   //     prev.map((img) => (img.id === id ? { ...img, caption } : img))
//   //   );
//   // };

//   // const removeImage = (id: string) => {
//   //   setFeaturedImages((prev) =>
//   //     prev.map((img) =>
//   //       img.id === id ? { ...img, url: "", caption: "", file: undefined } : img
//   //     )
//   //   );
//   // };
//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault(); // prevent default form submission
//     const filteredHighlights = highlights
//       .filter((h) => h.title.trim() && h.value.trim())
//       .map(({ title, value }) => ({ title, value }));
//     dispatch(updateOrganizationHighlights({ highlights: filteredHighlights }));
//     console.log(JSON.stringify({ highlights: filteredHighlights }, null, 2));
//   };

//   return (
//     <div className="space-y-8">
//       <form className="space-y-6" onSubmit={handleSubmit}>
//         {/* Key Highlights */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-6">
//             Key Highlights
//           </h2>
//           <div className="space-y-6">
//             {highlights.map((highlight: any, index) => (
//               <div key={highlight.id}>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Highlight {index + 1}
//                   <span className="text-red-500 ml-1">*</span>
//                 </label>
//                 <div className="mt-1 grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <input
//                       type="text"
//                       value={highlight.title}
//                       onChange={(e) =>
//                         handleHighlightChange(
//                           highlight.id,
//                           "title",
//                           e.target.value
//                         )
//                       }
//                       className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                       placeholder="Enter highlight title"
//                     />
//                     <p className="mt-1 text-xs text-gray-500">
//                       Example: Students Placed, NAAC Rating
//                     </p>
//                   </div>
//                   <div>
//                     <input
//                       type="text"
//                       value={highlight.value}
//                       onChange={(e) =>
//                         handleHighlightChange(
//                           highlight.id,
//                           "value",
//                           e.target.value
//                         )
//                       }
//                       className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                       placeholder="Enter highlight value"
//                     />
//                     <p className="mt-1 text-xs text-gray-500">
//                       Example: 1000+, A++
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}

//             {/* Highlights Preview */}
//             {highlights.some((h) => h.title && h.value) && (
//               <div className="mt-8">
//                 <h3 className="text-sm font-medium text-gray-900 mb-4">
//                   Preview
//                 </h3>
//                 <div className="bg-gray-50 rounded-lg p-4">
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {highlights.map(
//                       (highlight: any) =>
//                         highlight.title &&
//                         highlight.value && (
//                           <div
//                             key={highlight.id}
//                             className="bg-white rounded-lg p-4 shadow-sm"
//                           >
//                             <p className="text-2xl font-bold text-blue-600">
//                               {highlight.value}
//                             </p>
//                             <p className="text-sm text-gray-600 mt-1">
//                               {highlight.title}
//                             </p>
//                           </div>
//                         )
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Featured Images */}
//         {/* <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-6">
//             Featured Images
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {featuredImages.map((image, index) => (
//               <div key={image.id} className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Image {index + 1}
//                     <span className="text-red-500 ml-1">*</span>
//                   </label>
//                   {image.url ? (
//                     <div className="relative group">
//                       <img
//                         src={image.url}
//                         alt={`Featured ${index + 1}`}
//                         className="w-full h-48 object-cover rounded-lg"
//                       />
//                       <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
//                         <button
//                           type="button"
//                           onClick={() => removeImage(image.id)}
//                           className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                         >
//                           Remove Image
//                         </button>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="mt-1">
//                       <input
//                         type="file"
//                         accept="image/*"
//                         onChange={(e) => handleImageChange(e, image.id)}
//                         className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                       />
//                       <p className="mt-1 text-xs text-gray-500">
//                         Recommended size: 1200x800 pixels (3:2 ratio)
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 <div>
//                   <input
//                     type="text"
//                     value={image.caption}
//                     onChange={(e) =>
//                       handleCaptionChange(image.id, e.target.value)
//                     }
//                     className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
//                     placeholder="Image caption"
//                   />
//                   <p className="mt-1 text-xs text-gray-500">
//                     Add a descriptive caption for the image
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div> */}

//         {/* Action Buttons */}
//         <div className="flex items-center justify-end gap-4">
//           <button
//             type="button"
//             className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
//           >
//             Save Changes
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { Highlight } from "@/types/business";
import { updateOrganizationHighlights } from "@/store/slices/organizationSlice";
import { useAppDispatch, useAppSelector } from "@/store/store";

export default function Highlights() {
  const [highlights, setHighlights] = useState<Highlight[]>([
    { title: "", value: "" },
    { title: "", value: "" },
    { title: "", value: "" },
    { title: "", value: "" },
  ]);

  const profileHighlights = useAppSelector(
    (state) => state?.organization?.profile?.highlights
  );

  useEffect(() => {
    if (profileHighlights && Array.isArray(profileHighlights)) {
      setHighlights(profileHighlights);
    }
  }, [profileHighlights]);

  const dispatch = useAppDispatch();

  const handleHighlightChange = (
    index: number,
    field: "title" | "value",
    value: string
  ) => {
    setHighlights((prev) =>
      prev.map((h, i) => (i === index ? { ...h, [field]: value } : h))
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const filteredHighlights = highlights
      .filter((h) => h.title.trim() && h.value.trim())
      .map(({ title, value }) => ({ title, value }));
    dispatch(updateOrganizationHighlights({ highlights: filteredHighlights }));
    console.log(JSON.stringify({ highlights: filteredHighlights }, null, 2));
  };

  return (
    <div className="space-y-8">
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Key Highlights */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Key Highlights
          </h2>
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div key={index}>
                <label className="block text-sm font-medium text-gray-700">
                  Highlight {index + 1}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="mt-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={highlight.title}
                      onChange={(e) =>
                        handleHighlightChange(index, "title", e.target.value)
                      }
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                      placeholder="Enter highlight title"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Example: Students Placed, NAAC Rating
                    </p>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={highlight.value}
                      onChange={(e) =>
                        handleHighlightChange(index, "value", e.target.value)
                      }
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                      placeholder="Enter highlight value"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Example: 1000+, A++
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Highlights Preview */}
            {highlights.some((h) => h.title && h.value) && (
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-900 mb-4">
                  Preview
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {highlights.map(
                      (highlight, index) =>
                        highlight.title &&
                        highlight.value && (
                          <div
                            key={index}
                            className="bg-white rounded-lg p-4 shadow-sm"
                          >
                            <p className="text-2xl font-bold text-blue-600">
                              {highlight.value}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {highlight.title}
                            </p>
                          </div>
                        )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
