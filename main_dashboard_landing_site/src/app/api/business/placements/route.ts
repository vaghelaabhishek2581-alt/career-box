import { NextResponse } from 'next/server';

const mockPlacementStats = {
    totalPlacements: 850,
    placementRate: 95,
    highestPackage: "45 LPA",
    averagePackage: "12 LPA",
    companiesVisited: 120,
    year: "2023-24"
  }

export async function GET() {
    return NextResponse.json(mockPlacementStats);
}