import { Job } from '@/types/business';
import { NextResponse } from 'next/server';

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    type: 'Full-time',
    department: 'Engineering',
    location: 'Bangalore, India',
    experience: '5-8 years',
    salary: '25-35 LPA',
    deadline: '2024-05-31',
    description: 'Looking for an experienced software engineer to lead our core platform team.',
    requirements: ['React', 'Node.js', 'AWS', 'System Design'],
    postedDate: '2024-03-15'
  },
  {
    id: '2',
    title: 'Product Manager',
    type: 'Full-time',
    department: 'Product',
    location: 'Mumbai, India',
    experience: '3-6 years',
    salary: '20-30 LPA',
    deadline: '2024-05-15',
    description: 'Seeking a product manager to drive our education technology initiatives.',
    requirements: ['Product Strategy', 'Agile', 'EdTech Experience'],
    postedDate: '2024-03-10'
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    type: 'Contract',
    department: 'Design',
    location: 'Remote',
    experience: '2-5 years',
    salary: '15-25 LPA',
    deadline: '2024-05-20',
    description: 'Looking for a creative designer to improve our product experience.',
    requirements: ['Figma', 'User Research', 'Design Systems'],
    postedDate: '2024-03-12'
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    type: 'Full-time',
    department: 'Engineering',
    location: 'Hyderabad, India',
    experience: '3-6 years',
    salary: '18-28 LPA',
    deadline: '2024-05-25',
    description: 'Join us to build and maintain our cloud infrastructure.',
    requirements: ['Kubernetes', 'AWS', 'CI/CD', 'Terraform'],
    postedDate: '2024-03-14'
  }
]
export async function GET() {
  return NextResponse.json(mockJobs);
}