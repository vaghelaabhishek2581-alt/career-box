import { NextResponse } from 'next/server';

const mockKey = [
    {
        id: "1",
        icon: "",
        name: "State-of-the-art Laboratories",
    },
    {
        id: "2",
        icon: "",
        name: "Modern Library with Digital Resources",
    }
]

export async function GET() {
    return NextResponse.json(mockKey);
}