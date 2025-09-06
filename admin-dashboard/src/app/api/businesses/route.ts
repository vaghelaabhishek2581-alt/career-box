import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic'; // Ensure this route is dynamic

const businesses = [
  {
    id: 1,
    name: 'Tech Solutions Inc.',
    email: 'contact@techsolutions.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    status: 'Pending',
    createdAt: '2024-03-20 14:30',
    updatedAt: '2024-03-20 14:30',
    type: 'Technology',
    website: 'www.techsolutions.com',
    description: 'Leading technology solutions provider...'
  },
  {
    id: 2,
    name: 'Global Industries Ltd.',
    email: 'info@globalindustries.com',
    phone: '+91 98765 43211',
    location: 'Delhi, India',
    status: 'Approved',
    createdAt: '2024-03-19 09:15',
    updatedAt: '2024-03-19 15:20',
    type: 'Manufacturing',
    website: 'www.globalindustries.com',
    description: 'Global manufacturing solutions...'
  },
  // Add more example data as needed
];

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return NextResponse.json(businesses);
}