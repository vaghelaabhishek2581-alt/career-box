import { NextResponse } from 'next/server';

const mockInfrastructure = [
  {
    id: '1',
    name: 'Main Building',
    description: 'Six-story modern building with smart classrooms and labs',
    image: '',
    specifications: [
      { name: 'Area', value: '50,000 sq ft' },
      { name: 'Smart Classrooms', value: '20' },
      { name: 'Labs', value: '10' },
      { name: 'Elevators', value: '4' }
    ],
    status: 'active' as const
  },
  {
    id: '2',
    name: 'Sports Complex',
    description: 'Multi-purpose sports facility with indoor and outdoor areas',
    image: '',
    specifications: [
      { name: 'Indoor Area', value: '20,000 sq ft' },
      { name: 'Outdoor Area', value: '5 acres' },
      { name: 'Sports Fields', value: '3' },
      { name: 'Gymnasium', value: 'Yes' }
    ],
    status: 'maintenance' as const
  }
]
export async function GET() {
  return NextResponse.json(mockInfrastructure);
}