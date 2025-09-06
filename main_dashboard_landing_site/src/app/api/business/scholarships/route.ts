import { NextResponse } from 'next/server';

const mockScholarships = [
  {
    id: "1",
    title: "Merit Scholarship",
    type: "Academic Excellence",
    provider: "University Foundation",
    year: "2024",
    amount: "$10,000",
    numberOfAwards: 50,
    startDate: "Jan 2024",
    endDate: "Dec 2024",
    applicationUrl: "https://example.com/scholarships/merit",
    verificationUrl: "https://example.com/verify/merit",
    description: "Awarded to outstanding students who demonstrate exceptional academic performance and leadership qualities.",
    eligibilityCriteria: [
      "Minimum GPA of 3.8",
      "Active participation in extracurricular activities",
      "Demonstrated leadership experience",
      "No disciplinary record",
      "Full-time student status"
    ],
    requiredDocuments: [
      "Academic transcripts",
      "Letter of recommendation",
      "Personal statement",
      "Extracurricular activity record",
      "Proof of enrollment"
    ],
    certificateImage: "",
    isVerified: true
  },
  {
    id: "2",
    title: "Research Excellence Scholarship",
    type: "Research",
    provider: "Research Department",
    year: "2024",
    amount: "$15,000",
    numberOfAwards: 20,
    startDate: "Mar 2024",
    endDate: "Feb 2025",
    applicationUrl: "https://example.com/scholarships/research",
    verificationUrl: "https://example.com/verify/research",
    description: "Supports students pursuing innovative research projects in STEM fields with potential for real-world impact.",
    eligibilityCriteria: [
      "Enrolled in research program",
      "Research proposal approved",
      "Faculty mentor assigned",
      "Minimum GPA of 3.5",
      "No concurrent scholarships"
    ],
    requiredDocuments: [
      "Research proposal",
      "Faculty recommendation",
      "Academic transcripts",
      "CV/Resume",
      "Research timeline"
    ],
    certificateImage: "",
    isVerified: true
  },
  {
    id: "3",
    title: "Need-Based Scholarship",
    type: "Financial Aid",
    provider: "Student Welfare Office",
    year: "2024",
    amount: "$8,000",
    numberOfAwards: 100,
    startDate: "Jan 2024",
    endDate: "Dec 2024",
    applicationUrl: "https://example.com/scholarships/need",
    verificationUrl: "https://example.com/verify/need",
    description: "Designed to support students from economically disadvantaged backgrounds who show academic promise.",
    eligibilityCriteria: [
      "Family income below threshold",
      "Minimum GPA of 3.0",
      "Demonstrated financial need",
      "Good academic standing",
      "No other major scholarships"
    ],
    requiredDocuments: [
      "Income tax returns",
      "Bank statements",
      "Academic transcripts",
      "Personal statement",
      "Family background details"
    ],
    certificateImage: "",
    isVerified: true
  }
]
export async function GET() {
  return NextResponse.json(mockScholarships);
}