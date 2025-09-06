'use client'

import MainHeader from '@/components/ui/main-title'
import React from 'react'
import { FaGlobeAmericas, FaIndustry, FaChartLine, FaTags, FaHandshake, FaCertificate } from 'react-icons/fa'

interface Region {
  id: string
  name: string
  marketShare: number
  tradeVolume: string
  keyProducts: string[]
  tradePartners: string[]
  tradeCertifications: string[]
}

interface TradeMarketInfo {
  primaryMarket: string
  businessScale: string
  marketDescription: string
  regions: Region[]
}

interface TradeMarketsSectionProps {
  tradeMarketInfo: TradeMarketInfo
}

export default function TradeMarketsSection({ tradeMarketInfo }: TradeMarketsSectionProps) {
  return (
    <div className="space-y-8">
      {/* Market Overview */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Trade & Markets"></MainHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <FaIndustry className="w-5 h-5" />
              </div>
              <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate">Primary Market</h3>
                <p className="text-sm text-gray-600">{tradeMarketInfo.primaryMarket}</p>
              </div>
            </div>
          </div>

          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                <FaChartLine className="w-5 h-5" />
              </div>
              <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate">Business Scale</h3>
                <p className="text-sm text-gray-600">{tradeMarketInfo.businessScale}</p>
              </div>
            </div>
          </div>

          <div className="cardStyle p-[20px]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                <FaGlobeAmericas className="w-5 h-5" />
              </div>
              <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate">Coverage</h3>
                <p className="text-sm text-gray-600">{tradeMarketInfo.regions.length} Regions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="cardStyle p-[20px]">
          <h3 className="font-medium text-gray-900 mb-2">Market Description</h3>
          <p className="text-sm text-gray-600">{tradeMarketInfo.marketDescription}</p>
        </div>
      </div>

      {/* Geographic Coverage */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Geographic Coverage"></MainHeader>
        <div className="grid grid-cols-1 gap-6">
          {tradeMarketInfo.regions.map((region) => (
            <div key={region.id} className="overflow-hidden cardStyle p-[20px]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                    <FaGlobeAmericas className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-normal text-gray-500">{region.name}</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-blue-600 font-medium">{region.marketShare}% Market Share</span>
                      <span className="text-sm text-gray-600">Volume: {region.tradeVolume}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {/* Key Products */}
                <div className="flex items-start gap-2">
                  <FaTags className="w-4 h-4 text-gray-400 mt-1" />
                  <div>
                    <span className="text-sm font-medium text-gray-600 block mb-2">Key Products</span>
                    <div className="flex flex-wrap gap-2">
                      {region.keyProducts.map((product, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-full"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Trade Partners */}
                <div className="flex items-start gap-2">
                  <FaHandshake className="w-4 h-4 text-gray-400 mt-1" />
                  <div>
                    <span className="text-sm font-medium text-gray-600 block mb-2">Trade Partners</span>
                    <div className="flex flex-wrap gap-2">
                      {region.tradePartners.map((partner, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-green-50 text-green-600 rounded-full"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Trade Certifications */}
                <div className="flex items-start gap-2">
                  <FaCertificate className="w-4 h-4 text-gray-400 mt-1" />
                  <div>
                    <span className="text-sm font-medium text-gray-600 block mb-2">Trade Certifications</span>
                    <div className="flex flex-wrap gap-2">
                      {region.tradeCertifications.map((cert, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-purple-50 text-purple-600 rounded-full"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 