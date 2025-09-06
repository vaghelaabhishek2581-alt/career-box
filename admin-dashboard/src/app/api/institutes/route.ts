import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const institutes = [
  {
    id: 1,
    name: 'Mumbai University',
    email: 'contact@mumbaiuniversity.edu',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    status: 'Pending',
    createdAt: '2024-03-20 14:30',
    updatedAt: '2024-03-20 14:30',
    type: 'University',
    website: 'www.mumbaiuniversity.edu',
    description: 'Leading educational institution...',
    accreditation: 'NAAC A++',
    courses: ['Engineering', 'Science', 'Arts', 'Commerce']
  },
  {
    id: 2,
    name: 'Delhi Institute of Technology',
    email: 'info@dit.edu',
    phone: '+91 98765 43211',
    location: 'Delhi, India',
    status: 'Approved',
    createdAt: '2024-03-19 09:15',
    updatedAt: '2024-03-19 15:20',
    type: 'Institute',
    website: 'www.dit.edu',
    description: 'Premier technical institute...',
    accreditation: 'NAAC A+',
    courses: ['Engineering', 'Technology', 'Management']
  }
];

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  return NextResponse.json(institutes);
}