import { Course } from '@/types/business'
import { NextResponse } from 'next/server'

const mockCourses: Course[] = [
  {
    id: '1',
    department: 'Computer Science & Engineering',
    level: 'Undergraduate',
    program: 'B.Tech',
    name: 'B.Tech in Computer Science & Engineering (Bioinformatics)',
    specialization: 'Bioinformatics',
    applicableStreams: ['Science', 'Computer Science'],
    duration: '4 Years',
    fees: {
      amount: 820000,
      duration: '4 Year'
    },
    highestPackage: {
      amount: 37.5,
      type: 'LPA'
    },
    totalIntake: 720,
    managementQuota: 26,
    examsAccepted: ['COMEDK UGET', 'JEE Main'],
    eligibility: {
      course: '10 + 2',
      minPercentage: 50
    },
    applicationsReceived: 531,
    cutOffs: [
      {
        year: '2024',
        round: 'R-1',
        general: 12450,
        obc: 7802,
        sc: 4032,
        st: 4510,
        ews: 10904,
        pwd: 5234
      }
    ],
    rating: 4.8,
    shortlistedCount: 531,
    description:
      'A comprehensive program in Computer Science with specialization in Bioinformatics',
    seats: 720,
    placement: '95%',
    highlights: [
      'Industry-aligned curriculum',
      'State-of-the-art labs',
      'Research opportunities'
    ]
  },
  {
    id: '2',
    department: 'Computer Science & Engineering',
    level: 'Undergraduate',
    program: 'B.Tech',
    name: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
    specialization: 'Artificial Intelligence',
    applicableStreams: ['Science', 'Computer Science'],
    duration: '4 Years',
    fees: {
      amount: 820000,
      duration: '4 Year'
    },
    highestPackage: {
      amount: 37.5,
      type: 'LPA'
    },
    totalIntake: 720,
    managementQuota: 26,
    examsAccepted: ['COMEDK UGET', 'JEE Main'],
    eligibility: {
      course: '10 + 2',
      minPercentage: 50
    },
    applicationsReceived: 531,
    cutOffs: [
      {
        year: '2024',
        round: 'R-1',
        general: 12450,
        obc: 7802,
        sc: 4032,
        st: 4510,
        ews: 10904,
        pwd: 5234
      }
    ],
    rating: 4.8,
    shortlistedCount: 531,
    description:
      'A cutting-edge program focusing on Artificial Intelligence and Machine Learning',
    seats: 720,
    placement: '98%',
    highlights: [
      'AI/ML Labs',
      'Industry Projects',
      'International Collaborations'
    ]
  },
  {
    id: '3',
    department: 'Computer Science & Engineering',
    level: 'Undergraduate',
    program: 'B.Tech',
    name: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
    specialization: 'Artificial Intelligence',
    applicableStreams: ['Science', 'Computer Science'],
    duration: '4 Years',
    fees: {
      amount: 820000,
      duration: '4 Year'
    },
    highestPackage: {
      amount: 37.5,
      type: 'LPA'
    },
    totalIntake: 720,
    managementQuota: 26,
    examsAccepted: ['COMEDK UGET', 'JEE Main'],
    eligibility: {
      course: '10 + 2',
      minPercentage: 50
    },
    applicationsReceived: 531,
    cutOffs: [
      {
        year: '2024',
        round: 'R-1',
        general: 12450,
        obc: 7802,
        sc: 4032,
        st: 4510,
        ews: 10904,
        pwd: 5234
      }
    ],
    rating: 4.8,
    shortlistedCount: 531,
    description:
      'A cutting-edge program focusing on Artificial Intelligence and Machine Learning',
    seats: 720,
    placement: '98%',
    highlights: [
      'AI/ML Labs',
      'Industry Projects',
      'International Collaborations'
    ]
  },
  {
    id: '4',
    department: 'Computer Science & Engineering',
    level: 'Undergraduate',
    program: 'B.Tech',
    name: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
    specialization: 'Artificial Intelligence',
    applicableStreams: ['Science', 'Computer Science'],
    duration: '4 Years',
    fees: {
      amount: 820000,
      duration: '4 Year'
    },
    highestPackage: {
      amount: 37.5,
      type: 'LPA'
    },
    totalIntake: 720,
    managementQuota: 26,
    examsAccepted: ['COMEDK UGET', 'JEE Main'],
    eligibility: {
      course: '10 + 2',
      minPercentage: 50
    },
    applicationsReceived: 531,
    cutOffs: [
      {
        year: '2024',
        round: 'R-1',
        general: 12450,
        obc: 7802,
        sc: 4032,
        st: 4510,
        ews: 10904,
        pwd: 5234
      }
    ],
    rating: 4.8,
    shortlistedCount: 531,
    description:
      'A cutting-edge program focusing on Artificial Intelligence and Machine Learning',
    seats: 720,
    placement: '98%',
    highlights: [
      'AI/ML Labs',
      'Industry Projects',
      'International Collaborations'
    ]
  }
]

export async function GET () {
  return NextResponse.json(mockCourses)
}
