/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
import {
  UserGroupIcon,
  AcademicCapIcon,
  ChevronDownIcon,
  BuildingOffice2Icon,
  PlusCircleIcon,
  BuildingOfficeIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import {
  BrickWall,
  BriefcaseBusiness,
  Building2,
  Command,
  Highlighter,
  LibraryBig,
  LocateFixed,
  NotebookText,
  ShieldCheck,
  ShieldHalf,
  SquareUserRound,
  TransgenderIcon,
  Trophy,
  Users,
  UsersRound,
} from "lucide-react";
import { useAppSelector } from "@/store/store";
import {
  selectOrganization,
  resetState,
} from "@/store/slices/organizationSlice";
import Image from "next/image";
import { getOrganizationProfile } from "@/store/slices/organizationSlice";
// Example business list - In real app, this would come from an API
// const businesses = [
//   {
//     id: 1,
//     name: "Bizz Tech Academy Private Limited",
//     email: "tech@example.com",
//   },
//   { id: 2, name: "Design School", email: "design@example.com" },
//   { id: 3, name: "Marketing Institute", email: "marketing@example.com" },
// ];
import { useAppDispatch } from "@/store/store";

const navigation = [
  // Main
  // {
  //   group: 'Main',
  //   items: [
  //     { name: 'Dashboard', href: '/', icon: HomeIcon },
  //     { name: 'Activity', href: '/activity', icon: BellIcon },
  //     { name: 'Messages', href: '/messages', icon: ChatBubbleLeftRightIcon },
  //   ]
  // },
  // Business Management
  {
    group: "Business Management",
    items: [
      // { name: 'Products', href: '/products', icon: BuildingStorefrontIcon },
      // { name: 'Services', href: '/services', icon: WrenchScrewdriverIcon },
      { name: "Courses", href: "/courses", icon: AcademicCapIcon },
      // { name: 'Events', href: '/events', icon: CalendarIcon },
      // { name: 'Jobs', href: '/jobs', icon: BriefcaseIcon },
      {
        name: "Edit Business",
        href: "/info",
        icon: BuildingOfficeIcon,
        subItems: [
          { name: "Page Info", href: "/info", icon: NotebookText },
          {
            name: "Organization Details",
            href: "/business-details",
            icon: Building2,
          },
          {
            name: "Statutory Profile",
            href: "/statutory-profile",
            icon: BriefcaseBusiness,
          },
          { name: "Highlights", href: "/highlights", icon: Highlighter },
          { name: "Buttons", href: "/buttons", icon: Command },
          { name: "Locations", href: "/locations", icon: LocateFixed },
          {
            name: "Facility Infrastructure",
            href: "/facility-infrastructure",
            icon: BrickWall,
          },
          {
            name: "Placement Overview",
            href: "/placement-overview",
            icon: Users,
          },
          { name: "Team Members", href: "/team-members", icon: UsersRound },
          {
            name: "Trade Market",
            href: "/trademarkets",
            icon: TransgenderIcon,
          },
          { name: "Rankings", href: "/rankings", icon: ShieldHalf },
          { name: "Awards", href: "/awards", icon: Trophy },
          { name: "Memberships", href: "/memberships", icon: SquareUserRound },
          {
            name: "Quality Compliance",
            href: "/quality-compliance",
            icon: ShieldCheck,
          },
          { name: "Scholarships", href: "/scholarships", icon: LibraryBig },
        ],
      },
    ],
  },
  // Marketing & Sales
  {
    group: "Marketing & Sales",
    items: [
      { name: "Leads", href: "/leads", icon: UserGroupIcon },
      // { name: 'Campaigns', href: '/campaigns', icon: MegaphoneIcon },
      // { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
      // { name: 'Revenue', href: '/revenue', icon: BanknotesIcon },
      // { name: 'Subscriptions', href: '/subscriptions', icon: CreditCardIcon },
    ],
  },
  // Administration
  // {
  //   group: 'Administration',
  //   items: [
  //     { name: 'User Roles', href: '/userRoles', icon: UsersIcon },
  //     { name: 'Tasks', href: '/tasks', icon: ClipboardDocumentListIcon },
  //     { name: 'Settings', href: '/settings', icon: CogIcon },
  //     { name: 'Help & Support', href: '/help', icon: QuestionMarkCircleIcon },
  //   ]
  // },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { organizationList, userProfile } = useAppSelector(selectOrganization);
  const organizationId = Cookies.get("organizationId");
  const currentOrganization = organizationList.find(
    (organization) => organization._id === organizationId
  );

  const [isBusinessDropdownOpen, setIsBusinessDropdownOpen] = useState(false);
  const [selectedOrganization, setSelectedOrganization] =
    useState(currentOrganization);
  const dispatch = useAppDispatch();
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {}
  );
  useEffect(() => {
    setSelectedOrganization(currentOrganization);
  }, [currentOrganization]);
  const isActive = (path: string) => {
    return pathname === path;
  };

  const toggleExpand = (itemName: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }));
  };
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-gray-900/50 z-40 lg:hidden ${
          isOpen ? "Block" : "hidden"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed left-0 z-50 w-64 bg-white shadow-lg transform h-full ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:top-16 transition-transform duration-300 ease-in-out group`}
      >
        <div className="flex flex-col h-full">
          {/* Logo - Mobile Only */}
          <div className="flex items-center justify-center h-16 bg-white border-b border-gray-100 lg:hidden">
            <Link href="/" className="text-xl font-bold text-blue-600">
              CareerBox Business
            </Link>
          </div>

          {/* Business Selector */}
          <div className="p-4">
            <div className="relative">
              <button
                type="button"
                className="w-full text-left rounded-lg transition-colors duration-200"
                onClick={() =>
                  setIsBusinessDropdownOpen(!isBusinessDropdownOpen)
                }
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <BuildingOffice2Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {selectedOrganization?.profileInfo?.organizationName}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {selectedOrganization?.contactInformation?.email}
                    </p>
                  </div>
                  <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                </div>
              </button>

              {/* Business Dropdown */}
              {isBusinessDropdownOpen && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-[60] max-h-64 overflow-y-auto scrollbar-none hover:scrollbar-thin hover:scrollbar-track-gray-100 hover:scrollbar-thumb-gray-300">
                  <div className="py-1">
                    {organizationList.map((organization: any) => (
                      <button
                        key={organization._id}
                        className={`w-full px-4 py-2 text-left hover:bg-gray-50 ${
                          selectedOrganization?._id === organization._id
                            ? "bg-blue-50"
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedOrganization(organization);
                          dispatch(resetState());
                          Cookies.set("organizationId", organization._id);
                          dispatch(getOrganizationProfile());
                          setIsBusinessDropdownOpen(false);
                        }}
                      >
                        <p className="text-sm font-medium text-gray-900">
                          {organization.profileInfo?.organizationName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {organization.contactInformation.email}
                        </p>
                      </button>
                    ))}
                    <Link
                      href="/business/new"
                      className="flex items-center w-full px-4 py-2 text-sm text-blue-600 hover:bg-gray-50"
                    >
                      <PlusCircleIcon className="w-5 h-5 mr-2" />
                      Add New Business
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 flex flex-col min-h-0">
            <nav className="flex-1 px-4 py-4 space-y-6 overflow-y-auto pb-20 scrollbar-none group-hover:scrollbar-thin group-hover:scrollbar-track-gray-100 group-hover:scrollbar-thumb-gray-300">
              {navigation.map((group) => (
                <div key={group.group}>
                  <h3 className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {group.group}
                  </h3>
                  <div className="mt-2 space-y-1">
                    {group.items.map((item) => {
                      const active = isActive(item.href);
                      const isExpanded = expandedItems[item.name] || false;

                      return (
                        <div key={item.name}>
                          {item.subItems ? (
                            <div
                              className={`flex items-center px-2 py-2 rounded-lg group transition-colors duration-200 cursor-pointer ${
                                active
                                  ? "bg-blue-50 text-blue-600 font-bold"
                                  : "text-gray-900 hover:bg-gray-50 font-medium"
                              }`}
                              onClick={() => toggleExpand(item.name)}
                            >
                              <item.icon
                                className={`w-5 h-5 mr-3 ${
                                  active
                                    ? "text-blue-600"
                                    : "text-gray-400 group-hover:text-blue-600"
                                }`}
                              />
                              {item.name}
                              <ChevronRightIcon
                                className={`w-5 h-5 ml-auto transition-transform duration-200 ${
                                  isExpanded ? "transform rotate-90" : ""
                                }`}
                              />
                            </div>
                          ) : (
                            <Link
                              href={item.href}
                              className={`flex items-center px-2 py-2 rounded-lg group transition-colors duration-200 ${
                                active
                                  ? "bg-blue-50 text-blue-600 font-bold"
                                  : "text-gray-900 hover:bg-gray-50 font-medium"
                              }`}
                            >
                              <item.icon
                                className={`w-5 h-5 mr-3 ${
                                  active
                                    ? "text-blue-600"
                                    : "text-gray-400 group-hover:text-blue-600"
                                }`}
                              />
                              {item.name}
                            </Link>
                          )}

                          {/* Sub-items */}
                          {item.subItems && isExpanded && (
                            <div className="ml-4 mt-1 space-y-1">
                              {item.subItems.map((subItem) => {
                                const subActive = isActive(subItem.href);
                                return (
                                  <Link
                                    key={subItem.name}
                                    href={subItem.href}
                                    className={`flex items-center px-2 py-2 rounded-lg group transition-colors duration-200 ${
                                      subActive
                                        ? "bg-blue-50 text-blue-600 font-bold"
                                        : "text-gray-900 hover:bg-gray-50 font-medium"
                                    }`}
                                  >
                                    <subItem.icon
                                      className={`w-5 h-5 mr-3 ${
                                        subActive
                                          ? "text-blue-600"
                                          : "text-gray-400 group-hover:text-blue-600"
                                      }`}
                                    />
                                    {subItem.name}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* User Profile Section */}
          <div className="sticky bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-100 mt-auto">
            <Link
              href="/profile"
              className="flex items-center space-x-3 hover:bg-gray-100 rounded-lg p-2"
            >
              <Image
                src={
                  userProfile?.profileImage ||
                  `https://ui-avatars.com/api/?name=${userProfile?.profileInformation?.basicProfile?.firstName} ${userProfile?.profileInformation?.basicProfile?.middleName}`
                }
                alt="User Avatar"
                className="w-8 h-8 rounded-full"
                width={32}
                height={32}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">
                  {userProfile?.profileInformation?.basicProfile?.firstName}{" "}
                  {userProfile?.profileInformation?.basicProfile?.middleName}
                </p>
                <p className="text-xs text-gray-500">Switch to User View</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
