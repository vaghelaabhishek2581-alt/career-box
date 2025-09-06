"use client";

import React from "react";
import type { TradeMarketRegionListProps } from "@/types/business";

export default function TradeMarketRegionList({
  regions,
  onEdit,
  onDelete,
  isLoading,
}: TradeMarketRegionListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-4">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (regions.length === 0) {
    return (
      <div className="text-center py-8">
        <svg
          className="mx-auto h-10 w-10 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No regions</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by adding a new trade market region.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {regions.map((region) => (
        <div
          key={region.id}
          className="bg-white rounded-xl shadow-sm overflow-hidden"
        >
          <div className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-base font-medium text-gray-900">
                  {region.region}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Market Share: {region.marketShare}% | Trade Volume:{" "}
                  {region.tradeVolume} {region.tradeVolumeUnit}
                </p>
              </div>
              <div className="flex space-x-1 ml-2">
                <button
                  onClick={() => onEdit(region)}
                  className="p-1.5 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg transition-colors duration-200"
                >
                  <span className="sr-only">Edit</span>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(region.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg transition-colors duration-200"
                >
                  <span className="sr-only">Delete</span>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {region.keyProducts.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-900">
                    Key Products
                  </h4>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {region.keyProducts.map((product) => (
                      <span
                        key={product}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {region.tradePartners.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-900">
                    Trade Partners
                  </h4>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {region.tradePartners.map((partner) => (
                      <span
                        key={partner}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {region.tradeCertifications.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-900">
                    Trade Certifications
                  </h4>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {region.tradeCertifications.map((certification) => (
                      <span
                        key={certification}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                      >
                        {certification}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
