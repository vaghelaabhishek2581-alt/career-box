import { NextResponse } from 'next/server';

const mockFacilities = [
  {
    id: '1',
    name: 'Computer Lab',
    description: 'State-of-the-art computer lab with latest hardware and software',
    image: '',
    capacity: 50,
    amenities: [
      { name: 'High-end PCs', available: true },
      { name: 'Internet', available: true },
      { name: 'Printing', available: true },
      { name: 'Air Conditioning', available: true },
      { name: 'Projector', available: true }
    ],
    status: 'active' as const
  },
  {
    id: '2',
    name: 'Library',
    description: 'Modern library with extensive collection of books and digital resources',
    image: '',
    capacity: 200,
    amenities: [
      { name: 'Study Rooms', available: true },
      { name: 'Digital Catalog', available: true },
      { name: 'Wi-Fi', available: true },
      { name: 'Printing', available: true },
      { name: 'Discussion Rooms', available: false }
    ],
    status: 'active' as const
  }
]
export async function GET() {
  return NextResponse.json(mockFacilities);
}