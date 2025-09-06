"use client";

import UserHeader from "@/components/user/UserHeader";
import {
  fetchFullProfile,
  fetchOtherOrganizations,
} from "@/store/slices/profileSlice";
import { useAppDispatch } from "@/store/store";
import React, { useEffect } from "react";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchFullProfile());
    dispatch(fetchOtherOrganizations());
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <div>
        <UserHeader />
      </div>
      <main className="mt-[86px]">{children}</main>
    </div>
  );
}
