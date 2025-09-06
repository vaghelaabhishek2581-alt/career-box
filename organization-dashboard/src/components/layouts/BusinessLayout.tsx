"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import {
  getOrganizationList,
  selectOrganization,
} from "@/store/slices/organizationSlice";
import { getOrganizationProfile } from "@/store/slices/organizationSlice";
import { getUserProfile } from "@/store/slices/organizationSlice";
import { useAppDispatch, useAppSelector } from "@/store/store";
import Cookies from "js-cookie";

interface BusinessLayoutProps {
  children: React.ReactNode;
}

export default function BusinessLayout({ children }: BusinessLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { organizationList, userProfile } = useAppSelector(selectOrganization);

  const dispatch = useAppDispatch();
  const organizationId = Cookies.get("organizationId");
  useEffect(() => {
    if (organizationList.length === 0) {
      dispatch(getOrganizationList());
    }
    const currentOrganization = organizationList.find(
      (organization) => organization._id === organizationId
    );
    if (!currentOrganization) {
      dispatch(getOrganizationProfile());
    }
    console.log(userProfile);
    if (userProfile == null) {
      dispatch(getUserProfile());
    }
  }, [organizationId, dispatch]);
  return (
    <div className="page-container">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="lg:pl-64">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Main Content */}
        <main className="py-6">
          <div className="mx-auto px-4 sm:px-4 lg:px-5 ">{children}</div>
        </main>
      </div>
    </div>
  );
}
