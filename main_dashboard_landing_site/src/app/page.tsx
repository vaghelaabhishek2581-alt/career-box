/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Star,
  ArrowRight,
  CheckCircle,
  User,
  UserCheck,
  Compass,
  MessageCircle,
  Mail,
  Phone,
  // Facebook,
  // Twitter,
  // Linkedin,
  // Instagram,
  // Send,
} from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { useAppDispatch } from "@/store/store";
import { createLead } from "@/store/slices/leadSlice";
import PhoneInput from "react-phone-input-2";

export default function Home() {
  // const [currentSlide, setCurrentSlide] = useState(0);
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    fieldOfInterest: "",
    courseLevel: "",
    courseOfInterest: "",
    isAgreed: false,
  });
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(createLead(formData));
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <motion.section
        variants={itemVariants}
        className="pt-32 pb-16 bg-gradient-to-br from-purple-50 via-white to-blue-50"
      >
        <div className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              variants={itemVariants}
              className="inline-block px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
            >
              Empowering Careers, Transforming Lives
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl font-extrabold text-gray-900 bg-red leading-tight tracking-tight"
            >
              Your Pathway to Professional Excellence right now
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-600 leading-relaxed"
            >
              Discover personalized career guidance, skill development, and
              opportunities that propel you towards your professional goals.
            </motion.p>

            <motion.div variants={itemVariants} className="flex space-x-4">
              <Link
                href="/signup"
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2 font-medium"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="https://whatsapp.com"
                className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all flex items-center gap-2 font-medium"
              >
                Join Community
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.867-2.03-.967-.272-.1-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </Link>
            </motion.div>
          </div>

          {/* Counselling Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-8 rounded-xl shadow-2xl border border-indigo-50"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Free Career Counselling
            </h2>
            <form
              autoComplete="off"
              onSubmit={handleFormSubmit}
              className="space-y-4"
            >
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  autoComplete="nope"
                  type="text"
                  placeholder="Your Name"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  autoComplete="nope"
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors z-10" />
                <PhoneInput
                  country={"in"}
                  value={formData.phone}
                  onChange={(phone: string) => {
                    setFormData((prev) => ({ ...prev, phone: `${phone}` }));
                  }}
                  enableSearch={true}
                  disableSearchIcon={true}
                  inputProps={{
                    name: "phone",
                    required: true,
                    placeholder: "+91 9876543210",
                  }}
                  containerStyle={{
                    width: "100%",
                  }}
                  inputStyle={{
                    width: "100%",
                    height: "48px",
                    paddingLeft: "48px",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.75rem",
                  }}
                  buttonStyle={{
                    display: "none",
                  }}
                  specialLabel=""
                  searchStyle={{
                    width: "100%",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.75rem",
                    marginTop: "5px",
                  }}
                  dropdownStyle={{
                    width: "300px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.75rem",
                  }}
                />
              </div>

              <div className="relative group">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <select
                  name="courseLevel"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={formData.courseLevel}
                  onChange={(e) =>
                    setFormData({ ...formData, courseLevel: e.target.value })
                  }
                  required
                >
                  <option value="">Select Course Level</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="postgraduate">Postgraduate</option>
                  <option value="diploma">Diploma</option>
                  <option value="doctorate">Doctorate/Ph.D</option>
                  <option value="advance-diploma">Advance Diploma</option>
                  <option value="executive-education">
                    Executive Education
                  </option>
                  <option value="skilling-certificate">
                    Skilling & Certificate
                  </option>
                  <option value="study-abroad">Study Abroad</option>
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
                <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  autoComplete="nope"
                  type="text"
                  placeholder="Course of Interest (e.g., MBA, M.B.B.S, B.Tech, B.E)"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  value={formData.courseOfInterest}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      courseOfInterest: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="flex items-start space-x-3">
                <input
                  autoComplete="nope"
                  type="checkbox"
                  id="consent"
                  className="mt-1 rounded text-indigo-600 focus:ring-indigo-500"
                  required
                  checked={formData.isAgreed}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isAgreed: e.target.checked,
                    })
                  }
                />
                <label htmlFor="consent" className="text-sm text-gray-600">
                  I agree to Careerbox's Privacy Policy and Terms & Conditions
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 font-medium"
              >
                Request Callback
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section variants={itemVariants} className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose CareerBox?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're more than a platform. We're your career partner, providing
              comprehensive support at every stage of your professional journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Career Guidance",
                description:
                  "Personalized roadmaps and expert counselling to align your passion with profession.",
                color: "text-indigo-600",
              },
              {
                icon: BookOpen,
                title: "Skill Development",
                description:
                  "Industry-relevant courses and training programs designed by experts.",
                color: "text-green-600",
              },
              {
                icon: Briefcase,
                title: "Job Opportunities",
                description:
                  "Exclusive job postings, internships, and networking connections.",
                color: "text-blue-600",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 group"
              >
                <feature.icon
                  className={`w-14 h-14 ${feature.color} mb-4 group-hover:scale-110 transition-transform`}
                />
                <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Statistics Section */}
      <motion.section
        variants={itemVariants}
        className="py-20 bg-indigo-900 text-white"
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10,000+", label: "Students Enrolled", icon: Star },
              {
                number: "500+",
                label: "Partner Institutes",
                icon: GraduationCap,
              },
              { number: "1,000+", label: "Job Placements", icon: Briefcase },
              { number: "95%", label: "Success Rate", icon: CheckCircle },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center space-y-3"
              >
                <stat.icon className="w-12 h-12 text-indigo-300 mb-2" />
                <div className="text-4xl font-bold">{stat.number}</div>
                <div className="text-indigo-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section variants={itemVariants} className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            How CareerBox Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Sign Up",
                description: "Create your free account",
                icon: User,
              },
              {
                step: "2",
                title: "Profile Setup",
                description: "Complete your career profile",
                icon: UserCheck,
              },
              {
                step: "3",
                title: "Get Guidance",
                description: "Receive personalized recommendations",
                icon: Compass,
              },
              {
                step: "4",
                title: "Start Learning",
                description: "Begin your career journey",
                icon: BookOpen,
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-medium mb-2 text-gray-800">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section variants={itemVariants} className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Singh",
                role: "Software Engineer",
                quote:
                  "CareerBox helped me transition into tech with their structured guidance.",
                avatar: "",
              },
              {
                name: "Rahul Kumar",
                role: "Recent Graduate",
                quote:
                  "The career counseling sessions were eye-opening and helped me choose the right path.",
                avatar: "",
              },
              {
                name: "Anita Patel",
                role: "Data Analyst",
                quote:
                  "The skill development programs are practical and industry-relevant.",
                avatar: "",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <img
                    src={
                      testimonial.avatar
                        ? testimonial.avatar
                        : "/images/avatars/no-avatar.svg"
                    }
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <div className="font-medium text-gray-800">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Partners Section */}
      <motion.section variants={itemVariants} className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Our Partners
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "TechEdu", logo: "" },
              { name: "InnoLearn", logo: "" },
              { name: "SkillBoost", logo: "" },
              { name: "CareerPro", logo: "" },
            ].map((partner, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center justify-center"
              >
                <img
                  src={
                    partner.logo
                      ? partner.logo
                      : "/images/avatars/no-avatar.svg"
                  }
                  alt={partner.name}
                  width={120}
                  height={60}
                  className="opacity-50 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        variants={itemVariants}
        className="py-20 bg-gradient-to-r from-indigo-900 to-purple-900 text-white"
      >
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
          >
            Ready to Transform Your Career?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-indigo-100 mb-10 max-w-3xl mx-auto"
          >
            Join thousands of successful professionals who have revolutionized
            their careers with CareerBox's comprehensive guidance and resources.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/signup"
              className="px-8 py-3 bg-white text-indigo-900 rounded-xl hover:bg-gray-100 font-medium transition-all flex items-center justify-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/common/contact"
              className="px-8 py-3 border border-white text-white rounded-xl hover:bg-white/10 font-medium transition-all flex items-center justify-center gap-2"
            >
              Talk to an Expert
              <MessageCircle className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

// /* eslint-disable react/no-unescaped-entities */
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   BookOpen,
//   GraduationCap,
//   Briefcase,
//   Star,
//   ArrowRight,
//   CheckCircle,
//   User,
//   UserCheck,
//   Compass,
//   MessageCircle,
//   Mail,
//   Phone,
//   ChevronRight,
//   Building2,
//   Clock,
//   Users,
//   // Facebook,
//   // Twitter,
//   // Linkedin,
//   // Instagram,
//   // Send,
// } from "lucide-react";
// import Header from "@/components/common/Header";
// import Footer from "@/components/common/Footer";
// import { useAppDispatch } from "@/store/store";
// import { createLead } from "@/store/slices/leadSlice";
// import PhoneInput from "react-phone-input-2";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// export default function Home() {
//   // const [currentSlide, setCurrentSlide] = useState(0);
//   const dispatch = useAppDispatch();

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     courseLevel: "",
//     courseOfInterest: "",
//     isAgreed: false,
//   });

//   // Mock data for courses
//   const popularCourses = [
//     {
//       id: 1,
//       name: "Online MBA",
//       duration: "2 Years",
//       specializations: "80+ Specializations",
//       universities: 37,
//       image: "/images/courses/mba.jpg"
//     },
//     {
//       id: 2,
//       name: "Executive MBA",
//       duration: "12-24 Months",
//       specializations: "40+ Specializations",
//       universities: 13,
//       image: "/images/courses/emba.jpg"
//     },
//     {
//       id: 3,
//       name: "Data Science & Analytics",
//       duration: "3-24 Months",
//       specializations: "25+ Specializations",
//       universities: 9,
//       image: "/images/courses/data-science.jpg"
//     }
//   ];

//   // Mock data for experts
//   const experts = [
//     {
//       id: 1,
//       name: "Dr. Sarah Johnson",
//       role: "Career Expert",
//       expertise: "Technology & IT",
//       consultations: 2081,
//       rating: 4.8,
//       image: "/images/experts/expert1.jpg"
//     },
//     {
//       id: 2,
//       name: "Prof. Michael Chen",
//       role: "Industry Mentor",
//       expertise: "Business & Management",
//       consultations: 1957,
//       rating: 4.9,
//       image: "/images/experts/expert2.jpg"
//     }
//   ];

//   const handleFormSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await dispatch(createLead(formData));
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.5,
//       },
//     },
//   };

//   return (
//     <main className="min-h-screen bg-gray-50">
//       <Header />

//       {/* Hero Section with Form - Similar to PW.live's clean design */}
//       <section className="relative pt-20 pb-16 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
//         <div className="container mx-auto px-4 py-12">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="text-white space-y-6">
//               <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//                 Find Your Perfect Career Path
//               </h1>
//               <p className="text-xl text-gray-200">
//                 Expert guidance to help you choose the right course and university for your future.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <div className="flex items-center gap-2">
//                   <Users className="w-5 h-5 text-blue-300" />
//                   <span className="text-gray-200">100,000+ Students</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Building2 className="w-5 h-5 text-blue-300" />
//                   <span className="text-gray-200">500+ Universities</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Star className="w-5 h-5 text-blue-300" />
//                   <span className="text-gray-200">4.8/5 Rating</span>
//                 </div>
//               </div>
//             </div>

//             {/* Counselling Form */}
//             <div className="bg-white p-8 rounded-xl shadow-lg">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//                 Get Free Career Counselling
//               </h2>
//               <form autoComplete="off" onSubmit={handleFormSubmit} className="space-y-4">
//                 <div className="relative group">
//                   <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
//                   <input
//                     autoComplete="nope"
//                     type="text"
//                     placeholder="Your Name"
//                     className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                     value={formData.fullName}
//                     onChange={(e) =>
//                       setFormData({ ...formData, fullName: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="relative group">
//                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
//                   <input
//                     autoComplete="nope"
//                     type="email"
//                     placeholder="Email Address"
//                     className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                     value={formData.email}
//                     onChange={(e) =>
//                       setFormData({ ...formData, email: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="relative group">
//                   <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors z-10" />
//                   <PhoneInput
//                     country={"in"}
//                     value={formData.phone}
//                     onChange={(phone: string) => {
//                       setFormData((prev) => ({ ...prev, phone: `${phone}` }));
//                     }}
//                     enableSearch={true}
//                     disableSearchIcon={true}
//                     inputProps={{
//                       name: "phone",
//                       required: true,
//                       placeholder: "+91 9876543210",
//                     }}
//                     containerStyle={{
//                       width: "100%",
//                     }}
//                     inputStyle={{
//                       width: "100%",
//                       height: "48px",
//                       paddingLeft: "48px",
//                       backgroundColor: "white",
//                       border: "1px solid #e5e7eb",
//                       borderRadius: "0.75rem",
//                     }}
//                     buttonStyle={{
//                       display: "none"
//                     }}
//                     specialLabel=""
//                     searchStyle={{
//                       width: "100%",
//                       border: "1px solid #e5e7eb",
//                       borderRadius: "0.75rem",
//                       marginTop: "5px"
//                     }}
//                     dropdownStyle={{
//                       width: "300px",
//                       border: "1px solid #e5e7eb",
//                       borderRadius: "0.75rem"
//                     }}
//                   />
//                 </div>

//                 <div className="relative group">
//                   <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
//                   <select
//                     name="courseLevel"
//                     className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
//                     value={formData.courseLevel}
//                     onChange={(e) =>
//                       setFormData({ ...formData, courseLevel: e.target.value })
//                     }
//                     required
//                   >
//                     <option value="">Select Course Level</option>
//                     <option value="undergraduate">Undergraduate</option>
//                     <option value="postgraduate">Postgraduate</option>
//                     <option value="diploma">Diploma</option>
//                     <option value="doctorate">Doctorate/Ph.D</option>
//                     <option value="advance-diploma">Advance Diploma</option>
//                     <option value="executive-education">Executive Education</option>
//                     <option value="skilling-certificate">Skilling & Certificate</option>
//                     <option value="study-abroad">Study Abroad</option>
//                   </select>
//                   <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
//                     <svg
//                       className="w-4 h-4 text-gray-400"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>
//                   </div>
//                 </div>

//                 <div className="relative group">
//                   <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
//                   <input
//                     autoComplete="nope"
//                     type="text"
//                     placeholder="Course of Interest (e.g., MBA, M.B.B.S, B.Tech, B.E)"
//                     className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                     value={formData.courseOfInterest}
//                     onChange={(e) =>
//                       setFormData({ ...formData, courseOfInterest: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="flex items-start space-x-3">
//                   <input
//                     autoComplete="nope"
//                     type="checkbox"
//                     id="consent"
//                     className="mt-1 rounded text-blue-600 focus:ring-blue-500"
//                     required
//                     checked={formData.isAgreed}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         isAgreed: e.target.checked,
//                       })
//                     }
//                   />
//                   <label htmlFor="consent" className="text-sm text-gray-600">
//                     I agree to Careerbox's Privacy Policy and Terms & Conditions
//                   </label>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 font-medium"
//                 >
//                   Request Callback
//                   <ArrowRight className="w-5 h-5" />
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Popular Courses Section - Inspired by CollegeVidya */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold">Popular Courses</h2>
//             <Button variant="outline" className="flex items-center gap-2">
//               View All Courses
//               <ChevronRight className="w-4 h-4" />
//             </Button>
//           </div>
//           <div className="grid md:grid-cols-3 gap-6">
//             {popularCourses.map((course) => (
//               <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
//                 <div className="relative h-48">
//                   <Image
//                     src={course.image}
//                     alt={course.name}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>
//                 <div className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">{course.name}</h3>
//                   <div className="space-y-2 text-gray-600">
//                     <div className="flex items-center gap-2">
//                       <Clock className="w-4 h-4" />
//                       <span>{course.duration}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <BookOpen className="w-4 h-4" />
//                       <span>{course.specializations}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Building2 className="w-4 h-4" />
//                       <span>Compare {course.universities} Universities</span>
//                     </div>
//                   </div>
//                   <Button className="w-full mt-4">
//                     Explore Course
//                   </Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Expert Counsellors Section - Similar to PW.live's faculty section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold">Our Expert Counsellors</h2>
//             <Button variant="outline" className="flex items-center gap-2">
//               View All Experts
//               <ChevronRight className="w-4 h-4" />
//             </Button>
//           </div>
//           <div className="grid md:grid-cols-2 gap-6">
//             {experts.map((expert) => (
//               <div key={expert.id} className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-6">
//                 <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
//                   <Image
//                     src={expert.image}
//                     alt={expert.name}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>
//                 <div className="flex-grow">
//                   <h3 className="text-xl font-semibold mb-1">{expert.name}</h3>
//                   <p className="text-gray-600 mb-2">{expert.role}</p>
//                   <Badge variant="secondary" className="mb-3">
//                     {expert.expertise}
//                   </Badge>
//                   <div className="flex items-center gap-4 text-sm text-gray-600">
//                     <div className="flex items-center gap-1">
//                       <Star className="w-4 h-4 text-yellow-400" />
//                       <span>{expert.rating}</span>
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <CheckCircle className="w-4 h-4 text-green-500" />
//                       <span>{expert.consultations}+ sessions</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center mb-12">Why Choose CareerBox?</h2>
//           <div className="grid md:grid-cols-4 gap-8">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <Users className="w-8 h-8 text-blue-600" />
//               </div>
//               <h3 className="text-xl font-semibold mb-2">100,000+</h3>
//               <p className="text-gray-600">Trusted Students</p>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <Building2 className="w-8 h-8 text-green-600" />
//               </div>
//               <h3 className="text-xl font-semibold mb-2">500+</h3>
//               <p className="text-gray-600">Partner Universities</p>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <GraduationCap className="w-8 h-8 text-purple-600" />
//               </div>
//               <h3 className="text-xl font-semibold mb-2">95%</h3>
//               <p className="text-gray-600">Success Rate</p>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <Star className="w-8 h-8 text-orange-600" />
//               </div>
//               <h3 className="text-xl font-semibold mb-2">4.8/5</h3>
//               <p className="text-gray-600">Student Rating</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <motion.section variants={itemVariants} className="py-20 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">
//               Why Choose CareerBox?
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               We're more than a platform. We're your career partner, providing
//               comprehensive support at every stage of your professional journey.
//             </p>
//           </div>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 icon: GraduationCap,
//                 title: "Career Guidance",
//                 description:
//                   "Personalized roadmaps and expert counselling to align your passion with profession.",
//                 color: "text-indigo-600",
//               },
//               {
//                 icon: BookOpen,
//                 title: "Skill Development",
//                 description:
//                   "Industry-relevant courses and training programs designed by experts.",
//                 color: "text-green-600",
//               },
//               {
//                 icon: Briefcase,
//                 title: "Job Opportunities",
//                 description:
//                   "Exclusive job postings, internships, and networking connections.",
//                 color: "text-blue-600",
//               },
//             ].map((feature, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="p-6 group"
//               >
//                 <feature.icon
//                   className={`w-14 h-14 ${feature.color} mb-4 group-hover:scale-110 transition-transform`}
//                 />
//                 <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
//                 <p className="text-gray-600">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* Statistics Section */}
//       <motion.section
//         variants={itemVariants}
//         className="py-20 bg-indigo-900 text-white"
//       >
//         <div className="container mx-auto px-6">
//           <div className="grid md:grid-cols-4 gap-8 text-center">
//             {[
//               { number: "10,000+", label: "Students Enrolled", icon: Star },
//               {
//                 number: "500+",
//                 label: "Partner Institutes",
//                 icon: GraduationCap,
//               },
//               { number: "1,000+", label: "Job Placements", icon: Briefcase },
//               { number: "95%", label: "Success Rate", icon: CheckCircle },
//             ].map((stat, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="flex flex-col items-center space-y-3"
//               >
//                 <stat.icon className="w-12 h-12 text-indigo-300 mb-2" />
//                 <div className="text-4xl font-bold">{stat.number}</div>
//                 <div className="text-indigo-200">{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* How It Works Section */}
//       <motion.section variants={itemVariants} className="py-20 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
//             How CareerBox Works
//           </h2>
//           <div className="grid md:grid-cols-4 gap-8">
//             {[
//               {
//                 step: "1",
//                 title: "Sign Up",
//                 description: "Create your free account",
//                 icon: User,
//               },
//               {
//                 step: "2",
//                 title: "Profile Setup",
//                 description: "Complete your career profile",
//                 icon: UserCheck,
//               },
//               {
//                 step: "3",
//                 title: "Get Guidance",
//                 description: "Receive personalized recommendations",
//                 icon: Compass,
//               },
//               {
//                 step: "4",
//                 title: "Start Learning",
//                 description: "Begin your career journey",
//                 icon: BookOpen,
//               },
//             ].map((step, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group"
//               >
//                 <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
//                   <step.icon className="w-8 h-8" />
//                 </div>
//                 <h3 className="text-xl font-medium mb-2 text-gray-800">
//                   {step.title}
//                 </h3>
//                 <p className="text-gray-600">{step.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* Testimonials Section */}
//       <motion.section variants={itemVariants} className="py-20 bg-white">
//         <div className="container mx-auto px-6">
//           <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
//             What Our Users Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 name: "Priya Singh",
//                 role: "Software Engineer",
//                 quote:
//                   "CareerBox helped me transition into tech with their structured guidance.",
//                 avatar: "",
//               },
//               {
//                 name: "Rahul Kumar",
//                 role: "Recent Graduate",
//                 quote:
//                   "The career counseling sessions were eye-opening and helped me choose the right path.",
//                 avatar: "",
//               },
//               {
//                 name: "Anita Patel",
//                 role: "Data Analyst",
//                 quote:
//                   "The skill development programs are practical and industry-relevant.",
//                 avatar: "",
//               },
//             ].map((testimonial, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300"
//               >
//                 <div className="flex mb-4">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <Star
//                       key={star}
//                       className="w-5 h-5 text-yellow-400 fill-current"
//                     />
//                   ))}
//                 </div>
//                 <p className="text-gray-600 mb-4 italic">
//                   "{testimonial.quote}"
//                 </p>
//                 <div className="flex items-center">
//                   <img
//                     src={
//                       testimonial.avatar
//                         ? testimonial.avatar
//                         : "/images/avatars/no-avatar.svg"
//                     }
//                     alt={testimonial.name}
//                     width={48}
//                     height={48}
//                     className="rounded-full mr-4"
//                   />
//                   <div>
//                     <div className="font-medium text-gray-800">
//                       {testimonial.name}
//                     </div>
//                     <div className="text-sm text-gray-500">
//                       {testimonial.role}
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* Partners Section */}
//       <motion.section variants={itemVariants} className="py-20 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
//             Our Partners
//           </h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {[
//               { name: "TechEdu", logo: "" },
//               { name: "InnoLearn", logo: "" },
//               { name: "SkillBoost", logo: "" },
//               { name: "CareerPro", logo: "" },
//             ].map((partner, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="flex items-center justify-center"
//               >
//                 <img
//                   src={
//                     partner.logo
//                       ? partner.logo
//                       : "/images/avatars/no-avatar.svg"
//                   }
//                   alt={partner.name}
//                   width={120}
//                   height={60}
//                   className="opacity-50 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0"
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* CTA Section */}
//       <motion.section
//         variants={itemVariants}
//         className="py-20 bg-gradient-to-r from-indigo-900 to-purple-900 text-white"
//       >
//         <div className="container mx-auto px-6 text-center">
//           <motion.h2
//             variants={itemVariants}
//             className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
//           >
//             Ready to Transform Your Career?
//           </motion.h2>
//           <motion.p
//             variants={itemVariants}
//             className="text-xl text-indigo-100 mb-10 max-w-3xl mx-auto"
//           >
//             Join thousands of successful professionals who have revolutionized
//             their careers with CareerBox's comprehensive guidance and resources.
//           </motion.p>
//           <motion.div
//             variants={itemVariants}
//             className="flex flex-col sm:flex-row gap-4 justify-center"
//           >
//             <Link
//               href="/signup"
//               className="px-8 py-3 bg-white text-indigo-900 rounded-xl hover:bg-gray-100 font-medium transition-all flex items-center justify-center gap-2"
//             >
//               Get Started
//               <ArrowRight className="w-5 h-5" />
//             </Link>
//             <Link
//               href="/common/contact"
//               className="px-8 py-3 border border-white text-white rounded-xl hover:bg-white/10 font-medium transition-all flex items-center justify-center gap-2"
//             >
//               Talk to an Expert
//               <MessageCircle className="w-5 h-5" />
//             </Link>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* Footer */}
//       <Footer />
//     </main>
//   );
// }
