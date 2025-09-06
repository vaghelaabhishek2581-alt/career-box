/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// 'use client';

// import React, { useState, useCallback, useEffect } from 'react';
// import { useDropzone } from 'react-dropzone';
// import Cropper from 'react-easy-crop';
// import { Dialog, Transition } from '@headlessui/react';
// import { Fragment } from 'react';
// import { ImageEditDialogProps, CroppedAreaPixels } from '@/types/business';

// export default function ImageEditDialog({
//   isOpen,
//   onClose,
//   onSave,
//   aspectRatio,
//   title,
//   minWidth = 200,
//   minHeight = 200,
// }: ImageEditDialogProps) {
//   const [image, setImage] = useState<string | null>(null);
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);
//   const [rotation, setRotation] = useState(0);
//   const [croppedAreaPixels, setCroppedAreaPixels] = useState<CroppedAreaPixels | null>(null);

//   // Reset state when dialog opens/closes
//   useEffect(() => {
//     if (!isOpen) {
//       setImage(null);
//       setCrop({ x: 0, y: 0 });
//       setZoom(1);
//       setRotation(0);
//       setCroppedAreaPixels(null);
//     }
//   }, [isOpen]);

//   const onDrop = useCallback((acceptedFiles: File[]) => {
//     const file = acceptedFiles[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         setImage(reader.result as string);
//         setCrop({ x: 0, y: 0 });
//         setZoom(1);
//         setRotation(0);
//       };
//       reader.readAsDataURL(file);
//     }
//   }, []);

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: {
//       'image/*': ['.png', '.jpg', '.jpeg', '.gif']
//     },
//     maxFiles: 1,
//     maxSize: 5 * 1024 * 1024 // 5MB
//   });

//   const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
//     setCroppedAreaPixels(croppedAreaPixels);
//   }, []);

//   const createCroppedImage = async () => {
//     if (!image || !croppedAreaPixels) return;

//     const canvas = document.createElement('canvas');
//     const img = new Image();
//     img.src = image;

//     await new Promise(resolve => {
//       img.onload = resolve;
//     });

//     canvas.width = croppedAreaPixels.width;
//     canvas.height = croppedAreaPixels.height;
//     const ctx = canvas.getContext('2d');

//     if (!ctx) return;

//     // Apply rotation if needed
//     if (rotation !== 0) {
//       ctx.translate(canvas.width / 2, canvas.height / 2);
//       ctx.rotate((rotation * Math.PI) / 180);
//       ctx.translate(-canvas.width / 2, -canvas.height / 2);
//     }

//     ctx.drawImage(
//       img,
//       croppedAreaPixels.x,
//       croppedAreaPixels.y,
//       croppedAreaPixels.width,
//       croppedAreaPixels.height,
//       0,
//       0,
//       croppedAreaPixels.width,
//       croppedAreaPixels.height
//     );

//     const croppedImage = canvas.toDataURL('image/jpeg', 0.9);
//     onSave(croppedImage);
//     onClose();
//   };

//   const handleDelete = () => {
//     onSave('');
//     onClose();
//   };

//   const handleReset = () => {
//     setCrop({ x: 0, y: 0 });
//     setZoom(1);
//     setRotation(0);
//   };

//   const handleClose = () => {
//     onClose();
//   };

//   return (
//     <Transition appear show={isOpen} as={Fragment}>
//       <Dialog as="div" className="relative z-50" onClose={handleClose}>
//         <Transition.Child
//           as={Fragment}
//           enter="ease-out duration-300"
//           enterFrom="opacity-0"
//           enterTo="opacity-100"
//           leave="ease-in duration-200"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <div className="fixed inset-0 bg-black bg-opacity-25" />
//         </Transition.Child>

//         <div className="fixed inset-0 overflow-y-auto">
//           <div className="flex min-h-full items-center justify-center p-4">
//             <Transition.Child
//               as={Fragment}
//               enter="ease-out duration-300"
//               enterFrom="opacity-0 scale-95"
//               enterTo="opacity-100 scale-100"
//               leave="ease-in duration-200"
//               leaveFrom="opacity-100 scale-100"
//               leaveTo="opacity-0 scale-95"
//             >
//               <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
//                 <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900 mb-4">
//                   {title}
//                 </Dialog.Title>

//                 {!image ? (
//                   <div
//                     {...getRootProps()}
//                     className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
//                       ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
//                   >
//                     <input {...getInputProps()} />
//                     <div className="space-y-2">
//                       <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
//                         <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4-4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                       </svg>
//                       <div className="text-gray-600">
//                         <span className="font-medium">Click to upload</span> or drag and drop
//                       </div>
//                       <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="space-y-4">
//                     <div className="relative h-[400px] w-full bg-gray-100 rounded-lg overflow-hidden">
//                       <Cropper
//                         image={image}
//                         crop={crop}
//                         zoom={zoom}
//                         rotation={rotation}
//                         aspect={aspectRatio}
//                         onCropChange={setCrop}
//                         onCropComplete={onCropComplete}
//                         onZoomChange={setZoom}
//                         onRotationChange={setRotation}
//                         minZoom={1}
//                         maxZoom={3}
//                         cropShape="rect"
//                         showGrid={true}
//                         restrictPosition={true}
//                         objectFit="contain"
//                         style={{
//                           containerStyle: {
//                             width: '100%',
//                             height: '100%',
//                             backgroundColor: '#f3f4f6'
//                           }
//                         }}
//                       />
//                     </div>
//                     <div className="space-y-4">
//                       <div className="flex items-center space-x-4">
//                         <label className="text-sm text-gray-600">Zoom:</label>
//                         <input
//                           type="range"
//                           value={zoom}
//                           min={1}
//                           max={3}
//                           step={0.1}
//                           onChange={(e) => setZoom(Number(e.target.value))}
//                           className="w-full"
//                         />
//                       </div>
//                       <div className="flex items-center space-x-4">
//                         <label className="text-sm text-gray-600">Rotation:</label>
//                         <input
//                           type="range"
//                           value={rotation}
//                           min={0}
//                           max={360}
//                           step={1}
//                           onChange={(e) => setRotation(Number(e.target.value))}
//                           className="w-full"
//                         />
//                       </div>
//                       <div className="flex justify-center">
//                         <button
//                           type="button"
//                           onClick={handleReset}
//                           className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//                         >
//                           Reset
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="mt-6 flex justify-between">
//                   <button
//                     type="button"
//                     onClick={handleDelete}
//                     className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                   >
//                     Remove Image
//                   </button>
//                   <div className="flex space-x-3">
//                     <button
//                       type="button"
//                       className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//                       onClick={handleClose}
//                     >
//                       Cancel
//                     </button>
//                     {image && (
//                       <button
//                         type="button"
//                         className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                         onClick={createCroppedImage}
//                       >
//                         Save Image
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </Dialog.Panel>
//             </Transition.Child>
//           </div>
//         </div>
//       </Dialog>
//     </Transition>
//   );
// }
"use client";

import React, { useState, useCallback, useEffect, Fragment } from "react";
import { useDropzone } from "react-dropzone";
import Cropper from "react-easy-crop";
import { Dialog, Transition } from "@headlessui/react";
import { ImageEditDialogProps, CroppedAreaPixels } from "@/types/business";

export default function ImageEditDialog({
  isOpen,
  onClose,
  onSave,
  aspectRatio,
  title,
  minWidth = 200,
  minHeight = 200,
}: ImageEditDialogProps) {
  const [image, setImage] = useState<string | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] =
    useState<CroppedAreaPixels | null>(null);

  // Reset state when dialog opens/closes
  useEffect(() => {
    if (!isOpen) {
      setImage(null);
      setOriginalFile(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setRotation(0);
      setCroppedAreaPixels(null);
    }
  }, [isOpen]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setOriginalFile(file);

      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setRotation(0);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif"],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  const onCropComplete = useCallback((_: any, croppedPixels: any) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const createCroppedImage = async () => {
    if (!image || !croppedAreaPixels || !originalFile) return;

    const canvas = document.createElement("canvas");
    const img = new Image();
    img.src = image;

    await new Promise((resolve) => {
      img.onload = resolve;
    });

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (rotation !== 0) {
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
    }

    ctx.drawImage(
      img,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.9)
    );
    if (!blob) return;

    const croppedFile = new File([blob], originalFile.name, {
      type: "image/jpeg",
    });

    onSave(croppedFile);
    onClose();
  };

  const handleDelete = () => {
    setOriginalFile(null);
    // onSave(null);
    onClose();
  };

  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={handleClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium leading-6 text-gray-900 mb-4"
                >
                  {title}
                </Dialog.Title>

                {!image ? (
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                      isDragActive
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="space-y-2">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4-4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="text-gray-600">
                        <span className="font-medium">Click to upload</span> or
                        drag and drop
                      </div>
                      <p className="text-sm text-gray-500">
                        PNG, JPG, GIF up to 5MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative h-[400px] w-full bg-gray-100 rounded-lg overflow-hidden">
                      <Cropper
                        image={image}
                        crop={crop}
                        zoom={zoom}
                        rotation={rotation}
                        aspect={aspectRatio}
                        onCropChange={setCrop}
                        onCropComplete={onCropComplete}
                        onZoomChange={setZoom}
                        onRotationChange={setRotation}
                        minZoom={1}
                        maxZoom={3}
                        cropShape="rect"
                        showGrid={true}
                        restrictPosition={true}
                        objectFit="contain"
                        style={{
                          containerStyle: {
                            width: "100%",
                            height: "100%",
                            backgroundColor: "#f3f4f6",
                          },
                        }}
                      />
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <label className="text-sm text-gray-600">Zoom:</label>
                        <input
                          type="range"
                          value={zoom}
                          min={1}
                          max={3}
                          step={0.1}
                          onChange={(e) => setZoom(Number(e.target.value))}
                          className="w-full"
                        />
                      </div>
                      <div className="flex items-center space-x-4">
                        <label className="text-sm text-gray-600">
                          Rotation:
                        </label>
                        <input
                          type="range"
                          value={rotation}
                          min={0}
                          max={360}
                          step={1}
                          onChange={(e) => setRotation(Number(e.target.value))}
                          className="w-full"
                        />
                      </div>
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    Remove Image
                  </button>
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                      onClick={handleClose}
                    >
                      Cancel
                    </button>
                    {image && (
                      <button
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        onClick={createCroppedImage}
                      >
                        Save Image
                      </button>
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
