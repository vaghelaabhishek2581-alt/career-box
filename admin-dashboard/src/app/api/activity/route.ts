import {NextResponse} from 'next/server';

const activities = [
    {
        id: 1,
        type: 'User Registration',
        user: 'John Doe',
        details: 'New user registration completed',
        timestamp: '2024-03-20 14:30',
        category: 'User Management',
        status: 'completed',
    },
    {
        id: 2,
        type: 'Business Verification',
        user: 'Tech Solutions Pvt Ltd',
        details: 'Business verification request submitted',
        timestamp: '2024-03-20 14:25',
        category: 'Business Management',
        status: 'pending',
    },
    {
        id: 3,
        type: 'Content Update',
        user: 'Admin User',
        details: 'Updated course content for "Web Development"',
        timestamp: '2024-03-20 14:20',
        category: 'Content Management',
        status: 'completed',
    },
    {
        id: 4,
        type: 'Payment Processing',
        user: 'Global Education Institute',
        details: 'Payment received for subscription renewal',
        timestamp: '2024-03-20 14:15',
        category: 'Financial',
        status: 'completed',
    },
    // Add more activities as needed
];

export async function GET() {
    return NextResponse.json(activities);
}
