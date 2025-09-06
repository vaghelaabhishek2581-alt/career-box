"use client";

import MainHeader from "@/components/ui/main-title";
import React from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

interface Address {
  type: string;
  addressLine: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  phone: string;
  email: string;
}

interface LocationsSectionProps {
  addresses: any;
}

export default function LocationsSection({ addresses }: LocationsSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <MainHeader klass="cardHeading" title="Our Locations"></MainHeader>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses?.map((address: any, index: number) => (
          <div key={index} className="cardStyle p-[20px] space-y-4">
            {/* Address Type */}
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {address.addressType}
            </div>

            {/* Address Details */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="space-y-1 min-h-[120px]">
                  <div className="font-medium text-gray-900">Address</div>
                  <div className="text-sm text-gray-600">{address.address}</div>
                  <div className="text-sm text-gray-600">
                    {address.city}, {address.state}
                  </div>
                  <div className="text-sm text-gray-600">
                    {address.country} - {address.zipCode}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3 pt-2">
                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                    <FaPhone className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-gray-600">{address.phone}</div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                    <FaEnvelope className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-gray-600">{address.email}</div>
                </div>

                {/* Website */}
                {/* <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                    <FaGlobe className="w-4 h-4" />
                  </div>
                  <a
                    href={address.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {address.website}
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
