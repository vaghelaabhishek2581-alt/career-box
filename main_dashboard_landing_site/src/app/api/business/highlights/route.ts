import { NextResponse } from 'next/server';

const mockHighlights = [
    {
        icon: "",
        name: "NAAC Accredited",
        grade: "Grade A+"
    },
    {
        icon: "",
        name: "50+ Programs",
        grade: "Across Disciplines"
    },
    {
        icon: "",
        name: "5000+ Students",
        grade: "Active Learners"
    }
]

export async function GET() {
    return NextResponse.json(mockHighlights);
}