"use client";

import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import type { Ranking, AddRankingDialogProps } from "@/types/business";
import Image from "next/image";

const initialFormState: Omit<Ranking, "id" | "createdAt" | "updatedAt"> = {
  title: "",
  type: "",
  organization: "",
  year: new Date().getFullYear(),
  rank: "",
  description: "",
  certificateImage: "",
  verificationUrl: "",
  isFeatured: false,
};

export default function AddRankingDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: AddRankingDialogProps) {
  const [formData, setFormData] =
    useState<Omit<Ranking, "id" | "createdAt" | "updatedAt">>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);
  const maxDescriptionLength = 300;

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title,
          type: initialData.type,
          organization: initialData.organization,
          year: initialData.year,
          rank: initialData.rank,
          description: initialData.description,
          certificateImage: initialData.certificateImage,
          verificationUrl: initialData.verificationUrl,
          isFeatured: initialData.isFeatured,
        });
        setCharCount(initialData.description.length);
        setImagePreview(initialData.certificateImage || null);
      } else {
        setFormData(initialFormState);
        setCharCount(0);
        setImagePreview(null);
      }
      setError(null);
    } else {
      setFormData(initialFormState);
      setCharCount(0);
      setImagePreview(null);
      setError(null);
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (!formData.title.trim()) {
        throw new Error("Ranking title is required");
      }
      if (!formData.organization.trim()) {
        throw new Error("Organization name is required");
      }
      if (!formData.rank.trim()) {
        throw new Error("Rank is required");
      }
      if (!formData.description.trim()) {
        throw new Error("Description is required");
      }

      await onSubmit(formData);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save ranking");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === "" ? 0 : parseInt(e.target.value);
    if (isNaN(value)) return;

    if (value < 1900 || value > new Date().getFullYear()) return;

    setFormData((prev) => ({ ...prev, year: value }));
  };

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    if (value.length <= maxDescriptionLength) {
      setFormData((prev) => ({ ...prev, description: value }));
      setCharCount(value.length);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setFormData((prev) => ({ ...prev, certificateImage: result }));
      setImagePreview(result);
      setError(null);
    };
    reader.onerror = () => {
      setError("Failed to read image file");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, certificateImage: "" }));
    setImagePreview(null);
  };

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-start justify-center p-4 pt-[84px]">
        <Dialog.Panel className="mx-auto w-full max-w-2xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[calc(100vh-104px)]">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-3xl">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-xl font-semibold text-gray-900 tracking-tight">
                {initialData ? "Edit Ranking" : "Add New Ranking"}
              </Dialog.Title>
              <button
                type="button"
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full p-1"
                disabled={isSubmitting}
              >
                <span className="sr-only">Close</span>
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-xl bg-red-50 p-4 border border-red-200">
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
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="title"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Ranking Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter ranking title"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="type"
                        className="block text-sm font-medium text-gray-900"
                      >
                        Ranking Type <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="type"
                        value={formData.type}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            type: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter ranking type"
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-sm font-medium text-gray-900"
                      >
                        Organization <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="organization"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            organization: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter organization name"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="year"
                        className="block text-sm font-medium text-gray-900"
                      >
                        Year <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        id="year"
                        value={formData.year}
                        onChange={handleNumberChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="1900"
                        max={new Date().getFullYear()}
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rank"
                        className="block text-sm font-medium text-gray-900"
                      >
                        Rank <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="rank"
                        value={formData.rank}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            rank: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter rank"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Description <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1">
                      <textarea
                        id="description"
                        value={formData.description}
                        onChange={handleDescriptionChange}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter ranking description..."
                        required
                        disabled={isSubmitting}
                      />
                      <div className="mt-1 text-right">
                        <span className="text-xs text-gray-500">
                          {charCount}/{maxDescriptionLength} characters
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="certificateImage"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Certificate Image
                    </label>
                    <div className="mt-1">
                      {imagePreview ? (
                        <div className="relative">
                          <Image
                            src={imagePreview}
                            alt="Certificate preview"
                            width={200}
                            height={200}
                            className="rounded-lg object-cover"
                          />
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          >
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-center rounded-lg border-2 border-dashed border-gray-300 px-6 py-8 hover:border-gray-400 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                          <div className="text-center">
                            <svg
                              className="mx-auto h-12 w-12 text-gray-400"
                              stroke="currentColor"
                              fill="none"
                              viewBox="0 0 48 48"
                            >
                              <path
                                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <div className="mt-4 flex text-sm text-gray-600">
                              <label
                                htmlFor="certificateImage"
                                className="relative cursor-pointer rounded-md bg-white font-medium text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 hover:text-blue-500"
                              >
                                <span>Upload a file</span>
                                <input
                                  id="certificateImage"
                                  name="certificateImage"
                                  type="file"
                                  className="sr-only"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  disabled={isSubmitting}
                                />
                              </label>
                              <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">
                              PNG, JPG, GIF up to 5MB
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="verificationUrl"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Verification URL
                    </label>
                    <input
                      type="url"
                      id="verificationUrl"
                      value={formData.verificationUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          verificationUrl: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://example.com/verify"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          isFeatured: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      disabled={isSubmitting}
                    />
                    <label
                      htmlFor="isFeatured"
                      className="ml-2 block text-sm text-gray-900"
                    >
                      Featured Ranking
                    </label>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-3xl flex justify-end space-x-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : initialData
                ? "Update Ranking"
                : "Add Ranking"}
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
