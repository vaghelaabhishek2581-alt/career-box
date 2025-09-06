import { NextResponse } from 'next/server';

const reviewMetrics = [
  { label: 'Faculty & Course', rating: 4.5 },
  { label: 'Infrastructure', rating: 4.6 },
  { label: 'Campus Life', rating: 4.7 },
  { label: 'Value for Money', rating: 4.7 },
  { label: 'Placements', rating: 4.6 }
]

export async function GET() {
  return NextResponse.json(reviewMetrics);
}