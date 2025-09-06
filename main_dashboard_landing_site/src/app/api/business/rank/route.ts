import { NextResponse } from 'next/server';

const mockRank = [
    {
        id: "1",
        icon: "",
        name: "Ranked 1st in Gujarat for Design Education",
    },
    {
        id: "2",
        icon: "",
        name: "Top 10 Private Universities in India",
    }
]

export async function GET() {
    return NextResponse.json(mockRank);
}