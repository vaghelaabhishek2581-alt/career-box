'use client'

import React from 'react'
import { FaFileAlt, FaCertificate, FaCheckCircle, FaFile, FaExternalLinkAlt } from 'react-icons/fa'
import Image from 'next/image'
import MainHeader from '@/components/ui/main-title'

interface QualityPolicy {
  statement: string
  objectives: string[]
}

interface QualityCertification {
  id: string
  name: string
  issuingAuthority: string
  issueDate: string
  expiryDate: string
  scope: string
  verificationUrl: string
  certificateImage: string
  isVerified: boolean
}

interface ComplianceStandard {
  id: string
  name: string
  description: string
  complianceLevel: string
  implementationDate: string
  nextReviewDate: string
  supportingDocuments: string[]
}

interface QualitySectionProps {
  qualityPolicy: QualityPolicy
  certifications: QualityCertification[]
  complianceStandards: ComplianceStandard[]
}

export default function QualitySection({ qualityPolicy, certifications, complianceStandards }: QualitySectionProps) {
  return (
    <div className="space-y-8">
      {/* Quality Policy */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Quality Policy"></MainHeader>
        
        <div className="cardStyle p-[20px]">
          <div className="flex items-start gap-5">
            <div className="w-[160px] h-[60px] rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <FaFileAlt className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-normal text-blue-500 mb-2">Policy Statement</h3>
              <p className="text-lg text-gray-600">{qualityPolicy.statement}</p>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <MainHeader klass="cardHeading" title="Quality Objectives"></MainHeader>
            <div className="flex flex-wrap gap-2">
              {qualityPolicy.objectives.map((objective, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-gray-50 text-gray-600 rounded-full">
                  {objective}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quality Certifications */}
      <div className="space-y-4">
        <MainHeader klass="cardHeading" title="Quality Certifications"></MainHeader>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="cardStyle">
              <div className="flex items-start gap-4 p-6">
              <div className="w-[50px]">
                  <img
                    src={cert.certificateImage || '/images/avatars/no-university.svg'}
                    alt={cert.name}
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-lg text-gray-900">{cert.name}</h3>
                    {cert.isVerified && (
                      <span className="text-green-600">
                        <FaCheckCircle className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{cert.issuingAuthority}</p>
                  <div className="mt-2 space-y-1 text-sm text-gray-500">
                    <p>Issue Date: {cert.issueDate}</p>
                    <p>Expiry Date: {cert.expiryDate}</p>
                    <p>Scope: {cert.scope}</p>
                  </div>
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 mt-2"
                  >
                    Verify Certificate
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Standards */}
      <div className="space-y-4">
        
        <MainHeader klass="cardHeading" title="Compliance Standards"></MainHeader>

        <div className="grid grid-cols-1 gap-6">
          {complianceStandards.map((standard) => (
            <div key={standard.id} className="cardStyle p-[20px]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                  <FaCertificate className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                  <h3 className="font-medium text-lg text-gray-900">{standard.name}</h3>
                    <span className="px-3 py-1 text-sm bg-green-50 text-green-600 rounded-full">
                      {standard.complianceLevel}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{standard.description}</p>
                  <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                    <span>Implemented: {standard.implementationDate}</span>
                    <span>Next Review: {standard.nextReviewDate}</span>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <FaFile className="w-4 h-4" />
                      <span>Supporting Documents</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {standard.supportingDocuments.map((doc, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-purple-50 text-purple-600 rounded-full"
                        >
                          {doc}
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