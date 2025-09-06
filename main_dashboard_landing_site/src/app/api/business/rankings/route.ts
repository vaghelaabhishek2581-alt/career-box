import { NextResponse } from 'next/server';

const mockRankings = [
    {
        id: "1",
        title: "NIRF Rankings",
        type: "National Institutional Ranking",
        organization: "Ministry of Education, Government of India",
        year: "2024",
        rank: "25",
        description: "Ranked among top 25 institutions in India for excellence in higher education, research output, and placement outcomes.",
        verificationUrl: "https://www.nirfindia.org/ranking",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "2",
        title: "QS World University Rankings",
        type: "Global University Ranking",
        organization: "Quacquarelli Symonds",
        year: "2024",
        rank: "355",
        description: "Recognized among top 400 universities worldwide for academic reputation, employer reputation, and research impact.",
        verificationUrl: "https://www.topuniversities.com",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "3",
        title: "Times Higher Education Impact Rankings",
        type: "Sustainability & Impact Ranking",
        organization: "Times Higher Education",
        year: "2024",
        rank: "150",
        description: "Recognized for contribution to UN Sustainable Development Goals and social impact initiatives.",
        verificationUrl: "https://www.timeshighereducation.com",
        certificateImage: "",
        isVerified: true
    },
    {
        id: "4",
        title: "AICTE-CII Survey",
        type: "Industry-Linked Technical Institute",
        organization: "AICTE & Confederation of Indian Industry",
        year: "2024",
        rank: "15",
        description: "Ranked among top institutions for industry collaboration, innovation, and entrepreneurship development.",
        verificationUrl: "https://www.aicte-india.org",
        certificateImage: "",
        isVerified: true
    }
]

export async function GET() {
    return NextResponse.json(mockRankings);
}