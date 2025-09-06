import { NextResponse } from 'next/server';

const mockQualityCertifications = [
    {
        id: "1",
        name: "ISO 9001:2015",
        issuingAuthority: "International Organization for Standardization",
        issueDate: "Jan 2023",
        expiryDate: "Jan 2026",
        scope: "Quality Management System for Higher Education",
        verificationUrl: "https://www.iso.org/certification/verify",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "2",
        name: "ISO 21001:2018",
        issuingAuthority: "International Organization for Standardization",
        issueDate: "Mar 2023",
        expiryDate: "Mar 2026",
        scope: "Educational Organizations Management System",
        verificationUrl: "https://www.iso.org/certification/verify",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "3",
        name: "NAAC A++ Grade",
        issuingAuthority: "National Assessment and Accreditation Council",
        issueDate: "Dec 2023",
        expiryDate: "Dec 2028",
        scope: "Institutional Accreditation",
        verificationUrl: "https://www.naac.gov.in/verify",
        certificateImage: "",
        isVerified: true
    }
]

export async function GET() {
    return NextResponse.json(mockQualityCertifications);
}