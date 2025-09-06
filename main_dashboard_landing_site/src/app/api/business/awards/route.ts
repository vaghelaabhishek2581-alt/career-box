import { NextResponse } from 'next/server';

const mockAwards = [
    {
        id: "1",
        title: "Best Engineering Institute of the Year",
        category: "Academic Excellence",
        year: "2024",
        issuer: "Education World",
        description: "Recognized for outstanding contribution to engineering education and research excellence.",
        verificationUrl: "https://educationworld.in/awards/2024",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "2",
        title: "Innovation Excellence Award",
        category: "Research & Innovation",
        year: "2023",
        issuer: "CII Industrial Innovation Awards",
        description: "Awarded for pioneering research initiatives and industry-academia collaboration.",
        verificationUrl: "https://www.cii.in/awards",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "3",
        title: "Green Campus Award",
        category: "Sustainability",
        year: "2024",
        issuer: "Green Building Council",
        description: "Recognized for sustainable campus initiatives and environmental consciousness.",
        verificationUrl: "https://igbc.in/awards",
        certificateImage: "",
        isVerified: true
    }
]

export async function GET() {
    return NextResponse.json(mockAwards);
}