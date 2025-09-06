/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Dialog } from "@headlessui/react";
import { useDropzone } from "react-dropzone";
import type {
  QualityCertification,
  AddQualityCertificateDialogProps,
} from "@/types/business";

const initialFormState: Omit<
  QualityCertification,
  "id" | "createdAt" | "updatedAt"
> = {
  name: "",
  issuingAuthority: "",
  issueDate: "",
  expiryDate: "",
  scope: "",
  certificateUrl: "",
  verificationUrl: "",
};

const MAX_SCOPE_CHARS = 500;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "application/pdf": [".pdf"],
};

const isPDF = (type: string) => type === "application/pdf";

export default function AddQualityCertificateDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: AddQualityCertificateDialogProps) {
  const [formData, setFormData] =
    useState<Omit<QualityCertification, "id" | "createdAt" | "updatedAt">>(
      initialFormState
    );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name,
          issuingAuthority: initialData.issuingAuthority,
          issueDate: initialData.issueDate,
          expiryDate: initialData.expiryDate || "",
          scope: initialData.scope,
          certificateUrl: initialData.certificateUrl || "",
          verificationUrl: initialData.verificationUrl || "",
        });
        if (initialData.certificateUrl) {
          setPreviewUrl(initialData.certificateUrl);
        }
      } else {
        setFormData(initialFormState);
        setCertificateFile(null);
        setPreviewUrl("");
      }
      setError(null);
    } else {
      setFormData(initialFormState);
      setCertificateFile(null);
      setPreviewUrl("");
      setError(null);
    }

    // Cleanup function to revoke object URLs
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [isOpen, initialData]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        if (file.size > MAX_FILE_SIZE) {
          setError("File size should not exceed 5MB");
          return;
        }

        // Revoke previous preview URL if it exists
        if (previewUrl && previewUrl.startsWith("blob:")) {
          URL.revokeObjectURL(previewUrl);
        }

        const newPreviewUrl = URL.createObjectURL(file);
        setCertificateFile(file);
        setPreviewUrl(newPreviewUrl);
        setFormData((prev) => ({
          ...prev,
          certificateUrl: newPreviewUrl,
        }));
      }
    },
    [previewUrl]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES,
    maxFiles: 1,
    multiple: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (!formData.name.trim()) {
        throw new Error("Certificate name is required");
      }
      if (!formData.issuingAuthority.trim()) {
        throw new Error("Issuing authority is required");
      }
      if (!formData.issueDate) {
        throw new Error("Issue date is required");
      }
      if (!formData.scope.trim()) {
        throw new Error("Scope is required");
      }

      // Here you would typically upload the file to your server/storage
      // and get back the URL before submitting the form
      if (certificateFile) {
        // Simulating file upload - in real implementation, you would upload the file
        // and get the URL from your server
        const certificateData = {
          name: certificateFile.name,
          size: certificateFile.size,
          url: URL.createObjectURL(certificateFile), // This should be replaced with the actual uploaded file URL
        };
        formData.certificateUrl = URL.createObjectURL(certificateFile);
      }

      await onSubmit(formData);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save certificate"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-x-0 top-[80px] bottom-0 flex items-start justify-center p-4">
        <Dialog.Panel className="w-full max-w-2xl rounded-xl bg-white shadow-2xl max-h-[calc(100vh-120px)] flex flex-col">
          <div className="flex-none px-6 py-4 border-b border-gray-200">
            <Dialog.Title className="text-lg font-medium text-gray-900">
              {initialData
                ? "Edit Quality Certificate"
                : "Add Quality Certificate"}
            </Dialog.Title>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            <form
              id="certificateForm"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-red-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        {error}
                      </h3>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Certificate Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label
                  htmlFor="issuingAuthority"
                  className="block text-sm font-medium text-gray-700"
                >
                  Issuing Authority <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="issuingAuthority"
                  name="issuingAuthority"
                  value={formData.issuingAuthority}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="issueDate"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Issue Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="issueDate"
                    name="issueDate"
                    value={formData.issueDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label
                    htmlFor="expiryDate"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    id="expiryDate"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="scope"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Scope <span className="text-red-500">*</span>
                  </label>
                  <span className="text-sm text-gray-500">
                    {formData.scope.length}/{MAX_SCOPE_CHARS}
                  </span>
                </div>
                <textarea
                  id="scope"
                  name="scope"
                  value={formData.scope}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_SCOPE_CHARS) {
                      handleInputChange(e);
                    }
                  }}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Certificate
                </label>
                <div
                  {...getRootProps()}
                  className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${
                    isDragActive
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-300"
                  } hover:border-blue-400 transition-colors duration-200 cursor-pointer relative`}
                >
                  <input {...getInputProps()} />
                  {previewUrl ? (
                    <div className="relative w-full h-48">
                      {certificateFile && isPDF(certificateFile.type) ? (
                        <div className="flex flex-col items-center justify-center h-full">
                          <svg
                            className="w-16 h-16 text-gray-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                          </svg>
                          <span className="mt-2 text-sm text-gray-500">
                            {certificateFile.name}
                          </span>
                        </div>
                      ) : (
                        <div className="relative h-full group">
                          <img
                            src={previewUrl}
                            alt="Certificate preview"
                            className="w-full h-full object-contain"
                          />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-50"></div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (
                                  previewUrl &&
                                  previewUrl.startsWith("blob:")
                                ) {
                                  URL.revokeObjectURL(previewUrl);
                                }
                                setCertificateFile(null);
                                setPreviewUrl("");
                                setFormData((prev) => ({
                                  ...prev,
                                  certificateUrl: "",
                                }));
                              }}
                              className="relative z-10 bg-white text-red-500 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-50 transition-colors duration-200"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-1 text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="flex text-sm text-gray-600 justify-center">
                        <span className="relative cursor-pointer rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                          Upload a file
                        </span>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, PDF up to 5MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="verificationUrl"
                  className="block text-sm font-medium text-gray-700"
                >
                  Verification URL
                </label>
                <input
                  type="url"
                  id="verificationUrl"
                  name="verificationUrl"
                  value={formData.verificationUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://"
                  disabled={isSubmitting}
                />
              </div>
            </form>
          </div>

          <div className="flex-none px-6 py-4 border-t border-gray-200">
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="certificateForm"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : initialData ? "Update" : "Add"}{" "}
                Certificate
              </button>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
