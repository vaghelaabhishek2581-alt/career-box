"use client";

import React from "react";
import Link from "next/link";
import RevenueChart from "@/components/dashboard/RevenueChart";
import RecentLeads from "@/components/dashboard/RecentLeads";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import SubscriptionStatus from "@/components/dashboard/SubscriptionStatus";
import CourseEnrollments from "@/components/dashboard/CourseEnrollments";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";
import QuickActions from "@/components/dashboard/QuickActions";
import {
  UserGroupIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  // BriefcaseIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Sample data for stats
// const stats = [
//   {
//     name: "Total Leads",
//     value: "2,847",
//     change: "+12.5%",
//     trend: "up",
//     icon: UserGroupIcon,
//   },
//   {
//     name: "Active Courses",
//     value: "24",
//     change: "+4.3%",
//     trend: "up",
//     icon: AcademicCapIcon,
//   },
//   {
//     name: "Revenue",
//     value: "₹4.2L",
//     change: "-2.4%",
//     trend: "down",
//     icon: CurrencyDollarIcon,
//   },
//   {
//     name: "Job Postings",
//     value: "18",
//     change: "+8.7%",
//     trend: "up",
//     icon: BriefcaseIcon,
//   },
// ];

// Sample data for recent leads
// const recentLeads = [
//   {
//     name: "Rahul Sharma",
//     email: "rahul.s@example.com",
//     course: "Full Stack Development",
//     status: "New",
//     date: "2 hours ago",
//   },
//   {
//     name: "Priya Patel",
//     email: "priya.p@example.com",
//     course: "Digital Marketing",
//     status: "Contacted",
//     date: "5 hours ago",
//   },
//   {
//     name: "Amit Kumar",
//     email: "amit.k@example.com",
//     course: "Data Science",
//     status: "Interested",
//     date: "1 day ago",
//   },
//   {
//     name: "Neha Singh",
//     email: "neha.s@example.com",
//     course: "UI/UX Design",
//     status: "Enrolled",
//     date: "1 day ago",
//   },
// ];

// Sample data for upcoming events
// const upcomingEvents = [
//   {
//     name: "Web Development Workshop",
//     date: "Tomorrow, 10:00 AM",
//     attendees: 45,
//     type: "Workshop",
//   },
//   {
//     name: "Career Counseling Session",
//     date: "Dec 15, 2:00 PM",
//     attendees: 12,
//     type: "Counseling",
//   },
//   {
//     name: "Digital Marketing Webinar",
//     date: "Dec 18, 11:00 AM",
//     attendees: 89,
//     type: "Webinar",
//   },
// ];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  link?: string;
}

function StatCard({ title, value, icon, trend, link }: StatCardProps) {
  const content = (
    <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              <span
                className={`text-sm ${
                  trend.isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs last month</span>
            </div>
          )}
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">{icon}</div>
      </div>
    </div>
  );

  if (link) {
    return (
      <Link href={link} className="block">
        {content}
      </Link>
    );
  }

  return content;
}

export default function DashboardPage() {
  // Revenue chart data
  // const revenueData = {
  //   labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  //   datasets: [
  //     {
  //       label: "Revenue",
  //       data: [320000, 420000, 380000, 450000, 420000, 480000],
  //       borderColor: "rgb(59, 130, 246)",
  //       backgroundColor: "rgba(59, 130, 246, 0.1)",
  //       fill: true,
  //     },
  //   ],
  // };

  // Course enrollment data
  // const enrollmentData = {
  //   labels: [
  //     "Web Dev",
  //     "Data Science",
  //     "Digital Marketing",
  //     "UI/UX",
  //     "Cloud Computing",
  //   ],
  //   datasets: [
  //     {
  //       label: "Enrollments",
  //       data: [65, 45, 38, 24, 18],
  //       backgroundColor: [
  //         "rgba(59, 130, 246, 0.8)",
  //         "rgba(16, 185, 129, 0.8)",
  //         "rgba(245, 158, 11, 0.8)",
  //         "rgba(99, 102, 241, 0.8)",
  //         "rgba(236, 72, 153, 0.8)",
  //       ],
  //     },
  //   ],
  // };

  return (
    <div className="page-container pt-16">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Overview of your institutes performance and activities
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/campaigns/new"
              className="bg-white text-blue-600 border-2 border-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50"
            >
              Create Campaign
            </Link>
            <Link
              href="/leads/new"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700"
            >
              Add Lead
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Courses"
            value={24}
            icon={<AcademicCapIcon className="w-6 h-6 text-blue-600" />}
            trend={{ value: 12, isPositive: true }}
            link="/courses"
          />
          <StatCard
            title="Active Applications"
            value={156}
            icon={<UserGroupIcon className="w-6 h-6 text-blue-600" />}
            trend={{ value: 8, isPositive: true }}
            link="/leads"
          />
          <StatCard
            title="Total Revenue"
            value="₹2.4Cr"
            icon={<CurrencyDollarIcon className="w-6 h-6 text-blue-600" />}
            trend={{ value: 15, isPositive: true }}
            link="/finance"
          />
          <StatCard
            title="Pending Approvals"
            value={8}
            icon={
              <ClipboardDocumentListIcon className="w-6 h-6 text-blue-600" />
            }
            trend={{ value: 5, isPositive: false }}
            link="/approvals"
          />
        </div>

        {/* Quick Actions Grid */}
        <QuickActions />

        {/* Charts & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <RevenueChart />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <CourseEnrollments />
          </div>
        </div>

        {/* Recent Activity & Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <RecentLeads />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <UpcomingEvents />
          </div>
        </div>

        {/* Activity & Subscription */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            <ActivityFeed />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <SubscriptionStatus />
          </div>
        </div>
      </div>
    </div>
  );
}
