import { Event } from '@/types/business';
import { NextResponse } from 'next/server';

const mockEvents: Event[] = [
  {
    id: '1',
    name: 'Tech Innovation Summit 2024',
    description: 'Annual technology conference showcasing latest innovations in EdTech',
    type: 'Conference',
    date: '2024-06-15',
    time: '9:00 AM',
    venue: 'Convention Center, Bangalore',
    speakers: ['Dr. John Smith', 'Sarah Johnson'],
    agenda: ['Future of EdTech', 'AI in Education', 'Digital Transformation'],
    registrationLink: 'https://example.com/register',
    image: '',
    mode: 'Hybrid'
  },
  {
    id: '2',
    name: 'Career Development Workshop',
    description: 'Interactive workshop on career planning and skill development',
    type: 'Workshop',
    date: '2024-05-20',
    time: '2:00 PM',
    venue: 'Virtual',
    speakers: ['Career Coach Mike', 'Industry Expert Jane'],
    agenda: ['Resume Building', 'Interview Skills', 'Career Planning'],
    registrationLink: 'https://example.com/workshop',
    image: '',
    mode: 'Virtual'
  },
  {
    id: '3',
    name: 'Annual Research Symposium',
    description: 'Showcase of cutting-edge research projects and findings',
    type: 'Conference',
    date: '2024-07-10',
    time: '10:00 AM',
    venue: 'University Auditorium',
    speakers: ['Prof. David Lee', 'Dr. Maria Garcia'],
    agenda: ['Research Presentations', 'Panel Discussions', 'Networking'],
    registrationLink: 'https://example.com/symposium',
    image: '',
    mode: 'In-Person'
  },
  {
    id: '4',
    name: 'Hackathon 2024',
    description: '48-hour coding challenge to solve real-world problems',
    type: 'Hackathon',
    date: '2024-08-01',
    time: '9:00 AM',
    venue: 'Innovation Hub',
    speakers: ['Tech Lead Sam', 'Mentor Team'],
    agenda: ['Problem Statement', 'Coding Sprint', 'Project Showcase'],
    registrationLink: 'https://example.com/hackathon',
    image: '',
    mode: 'Hybrid'
  }
]
export async function GET() {
  return NextResponse.json(mockEvents);
}