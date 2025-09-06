import { NextResponse } from 'next/server';

const mockReviews = [
  {
    id: '1',
    authorName: 'Prashabdhi Dilip Athawale',
    authorImage: '',
    program: 'B.Tech. in Chemical Engineering',
    batch: '2026',
    rating: 4.5,
    date: '11 Jun 2024',
    title: 'Take the course, only if you like it.',
    content: {
      faculty: 'Karnavati University is a private institution which was established in 2017. Karnavati University comprises six constituent colleges that include the Unitedworld Institute of Design, Unitedworld School of Business, Unitedworld School of Liberal Arts & Mass Communication, Unitedworld School of Law, Unitedworld School of Computational Intelligence, and Karnavati School of Dentistry.',
      infrastructure: 'Karnavati University is a private institution which was established in 2017. Karnavati University comprises six constituent colleges that include the Unitedworld Institute of Design, Unitedworld School of Business, Unitedworld School of Liberal Arts & Mass Communication, Unitedworld School of Law, Unitedworld School of Computational Intelligence, and Karnavati School of Dentistry.',
      campusLife: 'Karnavati University is a private institution which was established in 2017. Karnavati University comprises six constituent colleges that include the Unitedworld Institute of Design, Unitedworld School of Business, Unitedworld School of Liberal Arts & Mass Communication, Unitedworld School of Law, Unitedworld School of Computational Intelligence, and Karnavati School of Dentistry.'
    },
    metrics: {
      faculty: 5,
      infrastructure: 4,
      campusLife: 4,
      valueForMoney: 5,
      placements: 5
    }
  },
  // Add more mock reviews here...
]
export async function GET() {
  return NextResponse.json(mockReviews);
}