import { NextResponse } from 'next/server';

const mockComplianceStandards = [
  {
    id: "1",
    name: "AICTE Guidelines",
    description: "Compliance with All India Council for Technical Education guidelines for technical education institutions.",
    complianceLevel: "Fully Compliant",
    implementationDate: "Jan 2023",
    nextReviewDate: "Jan 2024",
    supportingDocuments: [
      "AICTE Approval Letter",
      "Infrastructure Report",
      "Faculty Qualifications",
      "Curriculum Documents"
    ]
  },
  {
    id: "2",
    name: "UGC Regulations",
    description: "Adherence to University Grants Commission regulations for higher education institutions.",
    complianceLevel: "Fully Compliant",
    implementationDate: "Mar 2023",
    nextReviewDate: "Mar 2024",
    supportingDocuments: [
      "UGC Recognition Letter",
      "Academic Calendar",
      "Research Guidelines",
      "Student Welfare Policies"
    ]
  },
  {
    id: "3",
    name: "NIRF Guidelines",
    description: "Compliance with National Institutional Ranking Framework parameters and guidelines.",
    complianceLevel: "Fully Compliant",
    implementationDate: "Jun 2023",
    nextReviewDate: "Jun 2024",
    supportingDocuments: [
      "NIRF Data Submission",
      "Research Publications",
      "Placement Records",
      "Infrastructure Details"
    ]
  }
]

export async function GET() {
  return NextResponse.json(mockComplianceStandards);
}