/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "./animations";
import {
  Mail,
  CheckCircle,
  Clock,
  FileCheck,
  UserCheck,
  Phone,
  School,
  Globe,
  MapPin,
  User,
  Lock,
  Library,
  Calendar,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { registerInstitute } from "@/store/slices/instituteSlice";
import { toast } from "react-hot-toast";

const InstituteInquiry = () => {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user);
  // Determine homepage based on pathname
  const homepageUrl = pathname?.includes("/common/institute")
    ? "/"
    : "/user/explore";

  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    instituteName: "",
    organizationType: "",
    contactName: "",
    contactNo: "",
    address: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
    contactViaMobile: false,
    contactViaEmail: false,
    subscribeToNewsletter: false,
    termsAccepted: false,
    universityType: "",
    establishmentYear: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    console.log(user);
    e.preventDefault();
    if (user.data) {
      dispatch(registerInstitute(formData));
      setIsSubmitted(true);
    } else {
      toast.error("Please login to register  an institute");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const value =
      e.target.type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  if (isSubmitted) {
    return (
      <motion.div>
        <div className="max-w-2xl mx-auto p-6">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Thank You for Your Interest!
            </h2>

            <div className="space-y-4 text-gray-600">
              <p>
                Your business inquiry has been successfully submitted. Our team
                will review your application and contact you within{" "}
                <span className="font-medium">24-48 business hours</span>.
              </p>

              <div className="bg-blue-50 rounded-xl p-4 mt-6">
                <h3 className="font-medium text-blue-900 mb-2">What's Next?</h3>
                <ul className="text-left space-y-2 text-blue-800">
                  <li className="flex items-start gap-2">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>
                      Verification call will be scheduled between 9 AM to 6 PM
                      (IST)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FileCheck className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>Documentation verification of your institution</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <UserCheck className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>Account activation upon successful verification</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-xl p-4 mt-6">
                <h3 className="font-medium text-purple-900 mb-2">
                  Contact Support
                </h3>
                <div className="text-left space-y-2 text-purple-800">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    <span>support@careerbox.in</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    <span>+91 9898-43-6995</span>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href={homepageUrl}
              className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
            >
              Go to Homepage
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="max-w-4xl mx-auto px-4">
      <motion.div
        variants={staggerContainer}
        className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <motion.div variants={fadeInUp} className="mb-10">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Register as Education Institutional Partner
          </h2>
          <p className="text-lg text-gray-600">
            Connect with education community & reach your target audience.
          </p>
        </motion.div>

        <form autoComplete="off" onSubmit={handleSubmit} className="space-y-8">
          <motion.div variants={fadeInUp} className="space-y-8">
            <div className="flex items-center space-x-2 text-xl font-medium text-gray-800 mb-6">
              <Mail className="w-6 h-6 text-blue-600" />
              <h3>Account Information</h3>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <input
                  autoComplete="nope"
                  type="email"
                  name="email"
                  placeholder="Login Email ID"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>
              <p className="text-sm text-gray-500 ml-2">
                Email ID should be your institutional email (e.g.,
                youremail@businessdomain.xxx)
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-8">
            <div className="flex items-center space-x-2 text-xl font-medium text-gray-800 mb-6">
              <School className="w-6 h-6 text-blue-600" />
              <h3>Institute Information</h3>
            </div>

            <div className="relative">
              <input
                autoComplete="nope"
                type="text"
                name="instituteName"
                placeholder="Institute/College/University Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                value={formData.instituteName}
                onChange={handleChange}
                required
              />
              <School className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>

            <div className="relative">
              <select
                name="organizationType"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200 appearance-none bg-white"
                value={formData.organizationType}
                onChange={handleChange}
                required
              >
                <option value="">Select Institute Type*</option>
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="university">University</option>
                <option value="education-institute">Education Institute</option>
                {/* <option value="consultant">Consultant</option>
                <option value="tutor">Tutor</option> */}
              </select>
              <Globe className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <select
                  name="universityType"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200 appearance-none bg-white"
                  value={formData.universityType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Institute Category*</option>
                  <option value="Public">Government</option>
                  <option value="Private">Private</option>
                  <option value="Deemed">Deemed</option>
                  <option value="Autonomous">Autonomous</option>
                  <option value="Central">Central</option>
                  <option value="State">State</option>
                </select>
                <Library className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>

              <div className="relative">
                <input
                  autoComplete="nope"
                  type="number"
                  name="establishmentYear"
                  max="9999"
                  placeholder="establishmentYear"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                  value={formData.establishmentYear}
                  onChange={handleChange}
                  required
                />
                <Calendar className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
            <div className="relative">
              <input
                autoComplete="nope"
                type="text"
                name="contactName"
                placeholder="Contact Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
              <User className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>

            <div className="relative">
              <input
                autoComplete="nope"
                type="tel"
                name="contactNo"
                placeholder="Contact Phone with code"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                value={formData.contactNo}
                onChange={handleChange}
                required
              />
              <Phone className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>

            <div className="relative">
              <textarea
                name="address"
                placeholder="Address of Organization"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200 min-h-[120px]"
                value={formData.address}
                onChange={handleChange}
                required
              />
              <MapPin className="w-5 h-5 text-gray-400 absolute left-4 top-6" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <select
                  name="country"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200 appearance-none bg-white"
                  value={formData.country}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="india">India</option>
                </select>
                <Globe className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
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

              <div className="relative">
                <select
                  name="state"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200 appearance-none bg-white"
                  value={formData.state}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select State</option>
                  {indianStates.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                <MapPin className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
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
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <input
                  autoComplete="nope"
                  type="text"
                  name="city"
                  placeholder="City"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
                <MapPin className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>

              <div className="relative">
                <input
                  autoComplete="nope"
                  type="text"
                  name="zipCode"
                  placeholder="Zip Code"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-12 transition-all duration-200"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                />
                <MapPin className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-center">
              <input
                autoComplete="nope"
                type="checkbox"
                name="contactViaMobile"
                id="contactViaMobile"
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                checked={formData.contactViaMobile}
                onChange={handleChange}
              />
              <label htmlFor="contactViaMobile" className="ml-3 text-gray-700">
                Contact me via mobile
              </label>
            </div>

            <div className="flex items-center">
              <input
                autoComplete="nope"
                type="checkbox"
                name="contactViaEmail"
                id="contactViaEmail"
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                checked={formData.contactViaEmail}
                onChange={handleChange}
              />
              <label htmlFor="contactViaEmail" className="ml-3 text-gray-700">
                Contact me via email
              </label>
            </div>

            <div className="flex items-center">
              <input
                autoComplete="nope"
                type="checkbox"
                name="subscribeToNewsletter"
                id="subscribeToNewsletter"
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                checked={formData.subscribeToNewsletter}
                onChange={handleChange}
              />
              <label
                htmlFor="subscribeToNewsletter"
                className="ml-3 text-gray-700"
              >
                Subscribe to Newsletter
              </label>
            </div>

            <div className="flex items-center">
              <input
                autoComplete="nope"
                type="checkbox"
                name="termsAccepted"
                id="termsAccepted"
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                checked={formData.termsAccepted}
                onChange={handleChange}
                required
              />
              <label htmlFor="termsAccepted" className="ml-3 text-gray-700">
                I accept the{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  terms and conditions
                </Link>
              </label>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Register Now
            </button>
          </motion.div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default InstituteInquiry;
