import { NextResponse } from 'next/server';

const mockAddresses = [
    {
        type: "Head Office",
        addressLine: "A-101, Aryan City Flat, Opp. Nirman Homes, New S.G. Road, Gota",
        city: "Ahmedabad",
        state: "Gujarat",
        country: "India",
        zipCode: "382481",
        phone: "+91 79 1234 5678",
        email: "info@example.com",
        website: "www.example.com"
    },
    {
        type: "Branch Office",
        addressLine: "B-201, Tech Park, Near Metro Station, M.G. Road",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        zipCode: "560001",
        phone: "+91 80 9876 5432",
        email: "bangalore@example.com",
        website: "www.example.com"
    }
]

export async function GET() {
    return NextResponse.json(mockAddresses);
}