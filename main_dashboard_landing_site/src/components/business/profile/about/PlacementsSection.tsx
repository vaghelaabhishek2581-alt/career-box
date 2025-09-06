"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaBriefcase, FaChartLine, FaUsers, FaRupeeSign } from "react-icons/fa";
import MainHeader from "@/components/ui/main-title";

interface PlacementStat {
  totalPlacements: number;
  placementRate: number;
  highestPackage: string;
  averagePackage: string;
  companiesVisited: number;
  year: string;
}

interface TopRecruiter {
  id: string;
  name: string;
  logo: string;
  packageOffered: string;
  studentsHired: number;
  industry: string;
}

interface PlacementProcess {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface PlacementsSectionProps {
  placementOverView: any;
}

export default function PlacementsSection({
  placementOverView,
}: PlacementsSectionProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const placementProcess: PlacementProcess[] = [
    {
      title: placementOverView[0].title || "Pre-Placement Training",
      description:
        placementOverView[0].description ||
        "Our institute offers mock interviews, aptitude training, and soft skills workshops.",
      icon: <FaUsers className="w-6 h-6" />,
    },
    {
      title: placementOverView[1].titl || "Company Registration",
      description:
        placementOverView[1].description ||
        "Companies are invited to register through our portal and submit job descriptions.",
      icon: <FaBriefcase className="w-6 h-6" />,
    },
    {
      title: placementOverView[2].title || "Selection Process",
      description:
        placementOverView[2].description ||
        "Selection includes an aptitude test, group discussion, and personal interview.",
      icon: <FaChartLine className="w-6 h-6" />,
    },
    {
      title: placementOverView[3].title || "Offer Acceptance",
      description:
        placementOverView[3].description ||
        "Students are informed of offers via email and acceptance is confirmed within 7 days.",
      icon: <FaRupeeSign className="w-6 h-6" />,
    },
  ];

  if (!isClient) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-64 bg-gray-200 rounded-xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Placement Process */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Placement Process"></MainHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placementProcess.map((process, index) => (
            <div
              key={index}
              className="p-[20px] flex items-start gap-4 cardStyle"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                {process.icon}
              </div>
              <div className="space-y-2">
                <h3 className="font-normal text-[24px] leading-tight text-blue-500">
                  {process.title}
                </h3>
                <p className="text-sm text-gray-600">{process.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Statistics */}
      {/* <div className='space-y-4'>
        <MainHeader klass="cardHeading" title="Placement Statistics" year={stats.year}></MainHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                <FaUsers className="w-5 h-5" />
              </div>
              <h3 className="font-normal text-green-500">Total Placements</h3>
            </div>
            <p className="text-2xl font-normal text-gray-700 ml-[50px]">{stats.totalPlacements}</p>
          </div>

          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <FaChartLine className="w-5 h-5" />
              </div>
              <h3 className="font-normal text-blue-500">Placement Rate</h3>
            </div>
            <p className="text-2xl font-normal text-gray-700 ml-[50px]">{stats.placementRate}%</p>
          </div>

          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                <FaRupeeSign className="w-5 h-5" />
              </div>
              <h3 className="font-normal text-purple-500">Highest Package</h3>
            </div>
            <p className="text-2xl font-normal text-gray-700 ml-[50px]">{stats.highestPackage}</p>
          </div>

          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <FaBriefcase className="w-5 h-5" />
              </div>
              <h3 className="font-normal text-orange-500">Companies Visited</h3>
            </div>
            <p className="text-2xl font-normal text-gray-700 ml-[50px]">{stats.companiesVisited}</p>
          </div>
        </div>
      </div> */}

      {/* Top Recruiters */}
      {/* <div className='space-y-4'>
        <MainHeader klass="cardHeading" title="Top Recruiters"></MainHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {topRecruiters.map((recruiter) => (
            <div key={recruiter.id} className="cardStyle p-[20px]">
              <div className="flex items-start gap-4">
                <div className="">
                  <img
                    src={recruiter.logo || '/image-off.svg'}
                    alt={recruiter.name}
                    width={64}
                    height={64}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="font-normal text-blue-500">{recruiter.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{recruiter.industry}</p>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm font-medium text-gray-500">
                      Package: {recruiter.packageOffered}
                    </p>
                    <p className="text-sm text-gray-500">
                      Students Hired: {recruiter.studentsHired}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
}
