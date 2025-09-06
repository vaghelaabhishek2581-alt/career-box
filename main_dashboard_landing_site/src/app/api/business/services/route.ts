import { Service } from '@/types/business';
import { NextResponse } from 'next/server';

const mockServices: Service[] = [
  {
    id: "1",
    name: "Group Tution - IT | CS | AI ML",
    description: "Online & Offline comprehensive tutoring for IT, Computer Science, and AI/ML subjects",
    category: "Education",
    type: "Hybrid",
    price: {
      amount: 299,
      duration: "month"
    },
    image: '',
    availability: "Available",
    location: "Multiple Locations",
    duration: "2 hours/session",
    features: [
      "Expert Instructors",
      "Practice Sessions",
      "Study Material",
      "Doubt Clearing"
    ],
    provider: {
      name: "Tech Academy",
      rating: 4.8,
      verified: true
    }
  },
  {
    id: "2",
    name: "Group Tution - IT | CS | AI ML",
    description: "Online & Offline comprehensive tutoring for IT, Computer Science, and AI/ML subjects",
    category: "Education",
    type: "Hybrid",
    price: {
      amount: 299,
      duration: "month"
    },
    image: '',
    availability: "Available",
    location: "Multiple Locations",
    duration: "2 hours/session",
    features: [
      "Expert Instructors",
      "Practice Sessions",
      "Study Material",
      "Doubt Clearing"
    ],
    provider: {
      name: "Tech Academy",
      rating: 4.8,
      verified: true
    }
  }
]

export async function GET() {
  return NextResponse.json(mockServices);
}