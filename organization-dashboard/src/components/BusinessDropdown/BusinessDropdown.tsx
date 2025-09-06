/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  getOrganizationProfile,
  selectOrganization,
} from "@/store/slices/organizationSlice";
import { useAppSelector, useAppDispatch } from "@/store/store";
import Cookies from "js-cookie";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const BusinessDropdown = () => {
  const [loading, setLoading] = useState(false);
  const { organizationList } = useAppSelector(selectOrganization);
  const dispatch = useAppDispatch();
  const router = useRouter();
  if (loading) return <>Loading</>;
  return (
    <div className=" inset-0 z-[100] flex items-center justify-center bg-opacity-50">
      <div className=" rounded-lg  w-full max-w-md max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Select an Organization
          </h2>
        </div>
        <div>
          {organizationList.map((organization: any) => (
            <button
              key={organization._id}
              className="w-full text-left px-4 py-3 hover:bg-gray-50"
              onClick={async () => {
                setLoading(true);
                Cookies.set("organizationId", organization._id);
                await dispatch(getOrganizationProfile());
                setLoading(false);
                router.push("/");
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
        </div>
      </div>
    </div>
  );
};

export default BusinessDropdown;
