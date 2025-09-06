import { NextResponse } from 'next/server';

const mockMemberships = [
  {
    id: "1",
    organization: "Association of Indian Universities (AIU)",
    type: "Institutional Member",
    membershipNumber: "AIU/2024/IN/1234",
    startDate: "Jan 2024",
    endDate: "Dec 2024",
    description: "Full institutional membership granting access to inter-university activities and collaborations.",
    verificationUrl: "https://www.aiu.ac.in/verify",
    certificateImage: "",
    isVerified: true
  },
  {
    id: "2",
    organization: "National Board of Accreditation (NBA)",
    type: "Accredited Institution",
    membershipNumber: "NBA/2024/ACC/5678",
    startDate: "Mar 2024",
    endDate: "Mar 2027",
    description: "Accreditation status for engineering programs with highest grade.",
    verificationUrl: "https://www.nbaind.org/verify",
    certificateImage: "",
    isVerified: true
  },
  {
    id: "3",
    organization: "IEEE Computer Society",
    type: "Professional Chapter",
    membershipNumber: "IEEE/CS/2024/9012",
    startDate: "Jan 2024",
    endDate: "Dec 2024",
    description: "Professional chapter membership providing access to technical resources and networking.",
    verificationUrl: "https://www.computer.org/verify",
    certificateImage: "",
    isVerified: true
  }
]

export async function GET() {
  return NextResponse.json(mockMemberships);
}