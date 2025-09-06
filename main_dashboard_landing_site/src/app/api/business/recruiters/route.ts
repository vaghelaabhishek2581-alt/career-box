import { NextResponse } from 'next/server';

const mockTopRecruiters = [
  {
    id: "1",
    name: "Google",
    logo: "",
    packageOffered: "45 LPA",
    studentsHired: 15,
    industry: "Technology"
  },
  {
    id: "2",
    name: "Microsoft",
    logo: "",
    packageOffered: "43 LPA",
    studentsHired: 12,
    industry: "Technology"
  },
  {
    id: "3",
    name: "Amazon",
    logo: "",
    packageOffered: "41 LPA",
    studentsHired: 18,
    industry: "Technology"
  },
  {
    id: "4",
    name: "Goldman Sachs",
    logo: "",
    packageOffered: "35 LPA",
    studentsHired: 10,
    industry: "Finance"
  },
  {
    id: "5",
    name: "JP Morgan",
    logo: "",
    packageOffered: "32 LPA",
    studentsHired: 8,
    industry: "Finance"
  },
  {
    id: "6",
    name: "Adobe",
    logo: "",
    packageOffered: "30 LPA",
    studentsHired: 6,
    industry: "Technology"
  }
]

export async function GET() {
  return NextResponse.json(mockTopRecruiters);
}