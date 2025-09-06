import { NextResponse } from 'next/server';
import { FaGraduationCap, FaCalendarAlt, FaFileAlt, FaQuestionCircle } from 'react-icons/fa';

const quickLinks = [
    {
      title: 'Apply Now',
      description: 'Start your application process',
      icon: FaGraduationCap,
      href: '/apply'
    },
    {
      title: 'Admission Calendar',
      description: 'Important dates and deadlines',
      icon: FaCalendarAlt,
      href: '/admission-calendar'
    },
    {
      title: 'Download Brochure',
      description: 'Get detailed information',
      icon: FaFileAlt,
      href: '/brochure'
    },
    {
      title: 'FAQ',
      description: 'Frequently asked questions',
      icon: FaQuestionCircle,
      href: '/faq'
    }
  ]

export async function GET() {
    return NextResponse.json(quickLinks);
}