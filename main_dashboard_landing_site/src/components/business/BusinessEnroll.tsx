/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, cardHover } from "./animations";
import {
  Building2,
  Globe2,
  Link as LinkIcon,
  MessageSquareText,
  Briefcase,
  Upload,
  X,
  Mail,
  CheckCircle,
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useAppDispatch } from "@/store/store";
import { enrollBusiness } from "@/store/slices/businessSlice";

interface FormData {
  name: string;
  email: string;
  category: string;
  pageId: string;
  organizationSize: string;
  organizationType: string;
  website: string;
  tagline: string;
  logo: File | null;
  coverImage: File | null;
}

const BusinessEnroll = () => {
  const pathname = usePathname();
  useRouter();
  pathname.includes("/common/business")
      ? "/common/business"
      : "/business";
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    category: "",
    pageId: "",
    organizationSize: "",
    organizationType: "",
    website: "",
    tagline: "",
    logo: null,
    coverImage: null,
  });

  const [previewLogo, setPreviewLogo] = useState<string>("");
  const [previewCover, setPreviewCover] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dispatch = useAppDispatch();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // TODO: Handle form submission logic here
      const formDataToSend: any = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("organizationSize", formData.organizationSize);
      formDataToSend.append("organizationType", formData.organizationType);
      formDataToSend.append("website", formData.website);
      formDataToSend.append("tagline", formData.tagline);
      formDataToSend.append("uniquePageId", formData.pageId);
      if (formData.logo) formDataToSend.append("businessLogo", formData.logo);
      if (formData.coverImage)
        formDataToSend.append("coverImage", formData.coverImage);

      dispatch(enrollBusiness(formDataToSend));
      setIsSubmitted(true);
    } catch (error) {
      // console.error("Error submitting form:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onDropLogo = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    setFormData((prev) => ({ ...prev, logo: file }));
    const objectUrl = URL.createObjectURL(file);
    setPreviewLogo(objectUrl);
  }, []);

  const onDropCover = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    setFormData((prev) => ({ ...prev, coverImage: file }));
    const objectUrl = URL.createObjectURL(file);
    setPreviewCover(objectUrl);
  }, []);

  const {
    getRootProps: getLogoRootProps,
    getInputProps: getLogoInputProps,
    isDragActive: isLogoDragActive,
  } = useDropzone({
    onDrop: onDropLogo,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const {
    getRootProps: getCoverRootProps,
    getInputProps: getCoverInputProps,
    isDragActive: isCoverDragActive,
  } = useDropzone({
    onDrop: onDropCover,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const removeLogo = () => {
    setFormData((prev) => ({ ...prev, logo: null }));
    setPreviewLogo("");
  };

  const removeCover = () => {
    setFormData((prev) => ({ ...prev, coverImage: null }));
    setPreviewCover("");
  };

  const suggestedIds = ["careerbox", "careerbox.in", "careerbox123"];

  if (isSubmitted) {
    return (
      <motion.div

        className="max-w-2xl mx-auto p-6"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Business Profile Created Successfully!
          </h2>

          <div className="text-gray-600 mb-8">
            <p>Your business profile has been created successfully.</p>
          </div>

          <Link
            href="/business/dashboard"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
          >
            Go to Dashboard
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div

      className="max-w-8xl mx-auto px-4 py-8"
    >
      <div className="grid lg:grid-cols-[1.6fr,1.4fr] gap-8">
        {/* Enrollment Form - Left Column (Scrollable) */}
        <motion.div variants={staggerContainer}>
          <motion.div variants={fadeInUp} className="mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Create Your Business Profile
            </h2>
            <p className="text-lg text-gray-600 mt-2">
              Let's get started with a few details about your business
            </p>
            <p className="text-sm text-gray-500 mt-2">
              By continuing, you agree to our{" "}
              <Link href="/" className="text-purple-600 hover:underline">
                Terms & Conditions
              </Link>
            </p>
          </motion.div>

          <form autoComplete="off" onSubmit={handleSubmit} className="space-y-6">
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <input
                autoComplete="nope"
                  type="text"
                  name="name"
                  placeholder="Name of your Business / Institute / Profession*"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />

                <input
                autoComplete="nope"
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="relative group">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <input
                autoComplete="nope"
                  type="text"
                  name="category"
                  placeholder="Category of Business / Institute / Profession* (eg. Education & Learning)"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="relative group">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <input
                  autoComplete="nope"
                    type="text"
                    name="pageId"
                    placeholder="careerbox.in/business/ Add your Unique Page ID*"
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    value={formData.pageId}
                    onChange={handleChange}
                    required
                  />
                </div>
                <p className="text-sm text-gray-500 ml-2">
                  Minimum 8 letters, related to your brand or business name
                </p>
                <div className="flex gap-3 ml-2">
                  <span className="text-sm text-gray-600">Suggested IDs:</span>
                  {suggestedIds.map((id) => (
                    <span
                      key={id}
                      className="text-sm text-purple-600 cursor-pointer hover:text-purple-800 transition-colors"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, pageId: id }))
                      }
                    >
                      {id}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <select
                  name="organizationSize"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={formData.organizationSize}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Organization Size*</option>
                  <option value="micro">1-10 Staff Members</option>
                  <option value="small">11-50 Staff Members</option>
                  <option value="medium">51-200 Staff Members</option>
                  <option value="large">201-500 Staff Members</option>
                  <option value="large">501-1000 Staff Members</option>
                  <option value="large">1001-5000 Staff Members</option>
                  <option value="large">5001-10000 Staff Members</option>
                  <option value="large">10000+ Staff Members</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              <div className="relative group">
                <Globe2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <select
                  name="organizationType"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={formData.organizationType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Organization Type*</option>
                  <option value="self-employed">Self-employed</option>
                  <option value="proprietorship">Sole Proprietorship</option>
                  <option value="partnership">Partnership</option>
                  <option value="llp">LLP</option>
                  <option value="private">Private Company</option>
                  <option value="public">Public Company</option>
                  <option value="govt">Government Organization</option>
                  <option value="non-profit">Non-profit Organization</option>
                  <option value="trust">Trust</option>
                  <option value="ngo">NGO</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              <div className="relative group">
                <Globe2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <input
                autoComplete="nope"
                  type="url"
                  name="website"
                  placeholder="Website (e.g. https://www.domainname.com)"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="relative group">
                <MessageSquareText className="absolute left-4 top-6 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                <textarea
                  name="tagline"
                  placeholder="Tagline (e.g. An award-winning EdTech initiative of The Times of India Group.)"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 min-h-[120px] resize-y"
                  value={formData.tagline}
                  onChange={handleChange}
                  maxLength={144}
                />
                <div className="absolute right-4 bottom-2 text-sm text-gray-500">
                  {formData.tagline.length}/144
                </div>
              </div>

              {/* Logo Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Business Logo
                </label>
                <div
                  {...getLogoRootProps()}
                  className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                    isLogoDragActive
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-300 hover:border-purple-500"
                  }`}
                >
                  <input autoComplete="nope" {...getLogoInputProps()} />
                  {previewLogo ? (
                    <div className="relative inline-block">
                      <img
                        src={previewLogo}
                        alt="Logo preview"
                        className="w-32 h-32 object-contain mx-auto"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeLogo();
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-12 h-12 mx-auto text-gray-400" />
                      <p className="text-gray-600">
                        Drag & drop your logo here, or click to select
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG up to 5MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Cover Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Cover Image
                </label>
                <div
                  {...getCoverRootProps()}
                  className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                    isCoverDragActive
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-300 hover:border-purple-500"
                  }`}
                >
                  <input autoComplete="nope" {...getCoverInputProps()} />
                  {previewCover ? (
                    <div className="relative">
                      <img
                        src={previewCover}
                        alt="Cover preview"
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeCover();
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-12 h-12 mx-auto text-gray-400" />
                      <p className="text-gray-600">
                        Drag & drop your cover image here, or click to select
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG up to 5MB
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                Continue
              </button>
            </motion.div>
          </form>
        </motion.div>

        {/* Page Preview - Right Column (Sticky) */}
        <div className="relative">
          <motion.div
            variants={fadeInUp}
            className="sticky top-24 bg-white rounded-3xl shadow-lg overflow-hidden"
            style={{ height: "fit-content", maxHeight: "calc(100vh - 8rem)" }}
          >
            <h3 className="text-xl font-medium text-gray-800 p-6">
              Page Preview
            </h3>
            <motion.div
              variants={cardHover}
              whileHover="hover"
              className="relative"
            >
              {/* Cover Image */}
              <div className="relative h-40 bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-800">
                {/* Geometric Pattern Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundSize: "60px 60px",
                  }}
                />

                {previewCover ? (
                  <img
                    src={previewCover}
                    alt="Cover"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : null}
              </div>

              {/* Logo */}
              <div
                className="absolute left-8"
                style={{ top: "calc(160px - 80px)" }}
              >
                <div className="w-28 h-28 rounded-2xl flex items-center justify-center shadow-lg bg-white overflow-hidden">
                  {previewLogo ? (
                    <img
                      src={previewLogo}
                      alt="Logo"
                      className="w-full h-full object-contain rounded-2xl p-1 border border-white"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <Building2 className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="px-8 pt-12 pb-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-medium text-gray-800">
                    {formData.name || "Business Name"}
                  </h3>
                  <p className="text-gray-500">
                    {formData.category || "Business Category"}
                  </p>
                  <p className="text-gray-600">
                    {formData.tagline || "Tagline"}
                  </p>
                  <button className="bg-blue-500 text-white px-10 py-2 rounded-full text-lg font-medium hover:bg-blue-600 transition-colors duration-200">
                    + Follow
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default BusinessEnroll;
