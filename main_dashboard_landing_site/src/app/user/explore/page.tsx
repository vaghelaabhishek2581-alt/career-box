"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  Users,
  Building2,
  BookOpen,
  Calendar,
  Award,
  Clock,
  Target,
  MapPin,
  Star,
  HelpCircle,
  Sparkles,
  BookMarked,
  Lightbulb,
} from "lucide-react";

const ExplorePage = () => {
  // Premium Advertisement Section
  const premiumAds = [
    {
      title: "Premium Career Coaching",
      description: "Get personalized guidance from industry experts",
      image: "",
      badge: "Featured",
      price: "Starting at ₹999/month",
    },
    {
      title: "Interview Preparation",
      description: "Mock interviews with real recruiters",
      image: "",
      badge: "Popular",
      price: "₹1499/session",
    },
    {
      title: "Resume Building Service",
      description: "Professional resume crafting",
      image: "",
      badge: "New",
      price: "₹799/resume",
    },
  ];

  // Educational Institutions Section
  const educationalInstitutes = {
    nearbyInstitutes: [
      {
        name: "IIT Mumbai",
        location: "Mumbai, Maharashtra",
        rating: 4.8,
        image: "",
        programs: ["B.Tech", "M.Tech", "PhD"],
      },
      {
        name: "BITS Pilani",
        location: "Pilani, Rajasthan",
        rating: 4.7,
        image: "",
        programs: ["Engineering", "Management"],
      },
    ],
    topInstitutes: [
      {
        name: "IIM Ahmedabad",
        ranking: 1,
        specialization: "Management",
        image: "",
      },
      {
        name: "AIIMS Delhi",
        ranking: 2,
        specialization: "Medical Sciences",
        image: "",
      },
    ],
  };

  // Courses Section
  const courses = {
    trending: [
      {
        title: "Data Science Fundamentals",
        provider: "Microsoft",
        duration: "3 months",
        rating: 4.9,
        enrolled: "10K+",
      },
      {
        title: "Full Stack Development",
        provider: "IBM",
        duration: "6 months",
        rating: 4.8,
        enrolled: "8K+",
      },
    ],
    categories: [
      "Technology",
      "Business",
      "Design",
      "Marketing",
      "Healthcare",
      "Engineering",
    ],
  };

  // Upcoming Exams
  const upcomingExams = [
    {
      name: "GATE 2024",
      date: "February 2024",
      registrationEnd: "September 30, 2023",
      type: "Engineering",
    },
    {
      name: "CAT 2024",
      date: "November 2023",
      registrationEnd: "September 15, 2023",
      type: "Management",
    },
  ];

  // Job Opportunities
  const jobOpportunities = {
    featured: [
      {
        title: "Senior Software Engineer",
        company: "Google",
        location: "Bangalore",
        salary: "₹25-35 LPA",
        type: "Full-time",
      },
      {
        title: "Product Manager",
        company: "Amazon",
        location: "Hyderabad",
        salary: "₹20-30 LPA",
        type: "Full-time",
      },
    ],
    categories: ["Tech", "Finance", "Healthcare", "Education", "Marketing"],
  };

  // Promotional Cards
  const promotionalCards = [
    {
      title: "Free Career Counselling",
      description: "Book a session with our expert counsellors",
      icon: HelpCircle,
      action: "Book Now",
      color: "bg-purple-500",
    },
    {
      title: "Ask an Expert",
      description: "Get answers to your career questions",
      icon: Lightbulb,
      action: "Ask Now",
      color: "bg-blue-500",
    },
    {
      title: "Skill Assessment",
      description: "Evaluate your professional skills",
      icon: Target,
      action: "Start Test",
      color: "bg-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Premium Ads Carousel */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Sparkles className="w-6 h-6 text-yellow-500 mr-2" />
            Premium Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {premiumAds.map((ad, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg"
              >
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                    {ad.badge}
                  </span>
                </div>
                <div className="relative h-48">
                  <Image
                    src={
                      ad.image ? ad.image : "/images/avatars/no-services.svg"
                    }
                    alt={ad.title}
                    layout="fill"
                    objectFit="contain"
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-semibold mb-2">{ad.title}</h3>
                  <p className="text-sm text-gray-200 mb-2">{ad.description}</p>
                  <p className="text-lg font-semibold">{ad.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid bg-[#fff1de] grid-cols-1 md:grid-cols-3 gap-6 mb-12 p-8 rounded-2xl">
          {promotionalCards.map((card, index) => (
            <div
              key={index}
              className={`${card.color} p-6 rounded-2xl text-white group hover:shadow-lg transition-all cursor-pointer`}
            >
              <card.icon className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-white/80 mb-4">{card.description}</p>
            </div>
          ))}

          {/* Button wrapper to center */}
          <div className="col-span-full flex justify-center">
            <button className="px-4 py-2 bg-white text-gray-900 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors">
              Book Now
            </button>
          </div>
        </div>

        {/* Educational Institutes Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <Building2 className="w-6 h-6 mr-2 text-blue-600" />
              Top Educational Institutes
            </h2>
            <Link
              href="/institutes"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View All
            </Link>
          </div>

          {/* Nearby Institutes */}
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-red-500" />
            Institutes Near You
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {educationalInstitutes.nearbyInstitutes.map((institute, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 border-[1px] border-blue-600"
              >
                <div className="flex items-center space-x-4">
                  <div className="relative w-24 h-24">
                    <Image
                      src={
                        institute.image
                          ? institute.image
                          : "/images/avatars/no-services.svg"
                      }
                      alt={institute.name}
                      layout="fill"
                      objectFit="contain"
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{institute.name}</h4>
                    <p className="text-gray-600 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {institute.location}
                    </p>
                    <div className="flex items-center mt-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="ml-1 text-gray-700">
                        {institute.rating}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {institute.programs.map((program, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Top Ranked Institutes */}
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-yellow-500" />
            Top Ranked Institutes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {educationalInstitutes.topInstitutes.map((institute, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 border-[1px] border-blue-600"
              >
                <div className="relative w-full h-32 mb-4">
                  <Image
                    src={
                      institute.image
                        ? institute.image
                        : "/images/avatars/no-services.svg"
                    }
                    alt={institute.name}
                    layout="fill"
                    objectFit="contain"
                    className="rounded-lg"
                  />
                  <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-sm font-semibold">
                    #{institute.ranking}
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-2">{institute.name}</h4>
                <p className="text-gray-600 text-sm">
                  {institute.specialization}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Courses Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-green-600" />
              Featured Courses
            </h2>
            <Link
              href="/courses"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Browse All Courses
            </Link>
          </div>

          {/* Trending Courses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {courses.trending.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-[1px] border-blue-600"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      {course.title}
                    </h4>
                    <p className="text-gray-600 mb-2">by {course.provider}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {course.duration}
                      </span>
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {course.enrolled}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center bg-green-100 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-green-700 font-medium">
                      {course.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Course Categories */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {courses.categories.map((category, index) => (
              <Link
                key={index}
                href={`/courses/category/${category.toLowerCase()}`}
                className="bg-white rounded-xl p-4 text-center hover:shadow-md transition-shadow border-[1px] border-gray-300"
              >
                <span className="text-gray-700 font-medium">{category}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Upcoming Exams Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <BookMarked className="w-6 h-6 mr-2 text-red-600" />
            Upcoming Exams
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingExams.map((exam, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-[1px] border-blue-600"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-semibold">{exam.name}</h4>
                  <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
                    {exam.type}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-600 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Exam Date: {exam.date}
                  </p>
                  <p className="text-gray-600 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Registration Ends: {exam.registrationEnd}
                  </p>
                </div>
                <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-full hover:bg-red-700 transition-colors">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Job Opportunities Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <Briefcase className="w-6 h-6 mr-2 text-indigo-600" />
              Featured Jobs
            </h2>
            <Link
              href="/jobs"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View All Jobs
            </Link>
          </div>

          {/* Featured Jobs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {jobOpportunities.featured.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-[1px] border-blue-600"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold">{job.title}</h4>
                    <p className="text-gray-600">{job.company}</p>
                  </div>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm">
                    {job.type}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {job.salary}
                  </span>
                </div>
                <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Job Categories */}
          <div className="flex flex-wrap gap-4">
            {jobOpportunities.categories.map((category, index) => (
              <Link
                key={index}
                href={`/jobs/category/${category.toLowerCase()}`}
                className="px-4 py-2 bg-white rounded-full text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

        {/* Need Help Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">
                Need Help with Your Career?
              </h2>
              <p className="text-white/80">
                Our expert counselors are here to guide you through your career
                journey
              </p>
            </div>
            <div className="flex space-x-4">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-full hover:bg-blue-50 transition-colors font-medium">
                Schedule a Call
              </button>
              <button className="px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-400 transition-colors font-medium">
                Chat Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
