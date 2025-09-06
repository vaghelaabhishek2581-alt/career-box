import { NextResponse } from 'next/server';

// Mock database - replace with actual database calls
const leads = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul.s@example.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    course: 'Full Stack Development',
    status: 'New',
    source: 'Website',
    lastContact: '2024-03-15',
    nextFollowUp: '2024-03-20',
    notes: 'Interested in evening batch',
    assignedTo: 'Priya Sharma'
  },
  {
    id: 2,
    name: 'Neha Patel',
    email: 'neha.p@example.com',
    phone: '+91 87654 32109',
    location: 'Delhi, India',
    course: 'Digital Marketing',
    status: 'Contacted',
    source: 'Referral',
    lastContact: '2024-03-14',
    nextFollowUp: '2024-03-18',
    notes: 'Budget conscious, needs scholarship info',
    assignedTo: 'Amit Kumar'
  },
  {
    id: 3,
    name: 'Arun Kumar',
    email: 'arun.k@example.com',
    phone: '+91 76543 21098',
    location: 'Bangalore, India',
    course: 'Data Science',
    status: 'Qualified',
    source: 'Social Media',
    lastContact: '2024-03-13',
    nextFollowUp: '2024-03-16',
    notes: 'Ready to enroll, needs payment plan',
    assignedTo: 'Rajesh Kumar'
  }
];
export async function GET() {
  return NextResponse.json(leads);
}
