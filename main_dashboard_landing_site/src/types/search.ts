// Search Categories
export type SearchCategory =
  | 'colleges'
  | 'courses'
  | 'companies'
  | 'exams'
  | 'jobs'
  | 'people'
  | 'events'
  | 'products'
  | 'services'

interface BaseResult {
  id: string
  featured?: boolean
  rating: number
  image: string
  name?: string
  saved?: boolean
}

export interface CollegeResult extends BaseResult {
  type: 'college'
  location: string
  coursesCount: number
  fees: string
  collegeType: string
  publicUrl?: string
  rank?: string
  examsAccepted?: string[]
  averagePackage?: string
  followersCount?: number
}

export interface CourseResult extends BaseResult {
  collegeId: any
  type: 'course'
  title: string
  name?: string
  college: string
  duration: string
  fees: string
  nextIntake: string
  averagePackage: string
  eligibility: string
  students?: number
}

export interface CompanyResult extends BaseResult {
  type: 'company'
  name: string
  logo: string
  location: string
  industry: string
  size: string
  founded: string
  cotype: string
  averagePackage: string
  openPositions: number
}

export interface ExamResult extends BaseResult {
  type: 'exam'
  title: string
  date: string
  registrationDeadline: string
  eligibility: string
  mode: 'Online' | 'Offline' | 'Hybrid'
  location: string
}

export interface JobResult extends BaseResult {
  type: 'job'
  title: string
  company: string
  location: string
  salary: string
  experience: string
  jobType: string
  postedDate: string
  applications?: number
}

export interface EventResult extends BaseResult {
  type: 'event'
  title: string
  location: string
  date: string
  time: string
  etype: string
  entryFee: string
  attendees: number
  status: 'Upcoming' | 'Live' | 'Ended'
}

export interface ProductResult extends BaseResult {
  type: 'product'
  name: string
  price: number
  originalPrice?: number
  brand: string
  category: string
  inStock: boolean
  reviewCount: number
}

export interface ServiceResult extends BaseResult {
  type: 'service'
  title: string
  location: string
  category: string
  startingPrice: number
  duration: string
  experience: string
  reviewCount: number
}

export interface PeopleResult extends BaseResult {
  type: 'people'
  name: string
  title: string
  company: string
  location: string
  connections: number
  mutualConnections: number
  skills?: string[]
}

export type SearchResult =
  | CollegeResult
  | CourseResult
  | CompanyResult
  | ExamResult
  | JobResult
  | EventResult
  | ProductResult
  | ServiceResult
  | PeopleResult
