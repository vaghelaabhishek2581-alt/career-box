import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        message: "Business API - Use specific endpoints for data",
        endpoints: [
            "/api/business/address`",
            "/api/business/awards`",
            "/api/business/compilations`",
            "/api/business/courses",
            "/api/business/events",
            "/api/business/facilities",
            "/api/business/faculty",
            "/api/business/infrastructure",
            "/api/business/jobs",
            "/api/business/matrics",
            "/api/business/memberships",
            "/api/business/placements",
            "/api/business/products",
            "/api/business/quality",
            "/api/business/rankings",
            "/api/business/recruiter",
            "/api/business/reviews",
            "/api/business/scholarships",
            "/api/business/services"
        ]
    });
}