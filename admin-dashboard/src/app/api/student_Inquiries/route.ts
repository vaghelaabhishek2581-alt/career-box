import { NextResponse } from 'next/server';

const inq = [
    {
        id: 1,
        title: "Total Inquiries",
        value: "1,234",
        percentageChange: 8,
        lastMonth: "from last month",
        icon: "triangle-alert",
    },
    {
        id: 2,
        title: "Pending Inquiries",
        value: "45",
        percentageChange: 5,
        lastMonth: "from last month",
        icon: "triangle-alert",
    },
    {
        id: 3,
        title: "Resolved Inquiries",
        value: "1,156",
        percentageChange: 12,
        lastMonth: "from last month",
        icon: "triangle-alert" ,
    },
    {
        id: 4,
        title: "Rejected Inquiries",
        value: "33",
        percentageChange: 3,
        lastMonth: "from last month",
        icon: "triangle-alert",
    }
    // Add more activities as needed
];

export async function GET() {
    return NextResponse.json(inq);
}
