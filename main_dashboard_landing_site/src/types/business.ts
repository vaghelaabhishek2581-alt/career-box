export interface Business {
  id: string
  name: string
  description: string
  tagline?: string
  logo: string
  coverImage: string
  type: string
  category: string
  foundedYear: number
  establishedYear: number
  employeeCount: number
  userCount: number
  revenue: string
  companyRank: string
  status: string
  createdAt: string
  updatedAt: string
  verified: boolean
  ranking: string
  location: string
  totalCourses: number
  rating: number
  website: string
  phone: string
  email: string
  socialMedia: {
    facebook?: string
    twitter?: string
    linkedin?: string
    instagram?: string
  }
}

export interface CutOff {
  year: string
  round: string
  general: number
  obc: number
  sc: number
  st: number
  ews: number
  pwd: number
}

export interface Course {
  id: string
  department: string
  level: string
  program: string
  name: string
  description: string
  specialization: string
  applicableStreams: string[]
  duration: string
  fees: {
    amount: number
    duration: string
  }
  highestPackage: {
    amount: number
    type: string
  }
  totalIntake: number
  managementQuota: number
  examsAccepted: string[]
  eligibility: {
    course: string
    minPercentage: number
  }
  applicationsReceived: number
  cutOffs: CutOff[]
  rating: number
  shortlistedCount: number
  seats: number
  placement: string
  highlights: string[]
}

export interface Faculty {
  id: string
  name: string
  designation: string
  department: string
  qualification: string
  experience: string
  specialization: string[]
  bio: string
  image: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: string
  condition: string
  price: {
    current: number
    original: number
  }
  image: string
  inStock: boolean,
  specifications: {
    [key: string]: string
  }
  warranty: string
  seller: {
    name: string
    rating: number
    verified: boolean
  }
}

export interface Service {
  id: string
  name: string
  description: string
  category: string
  type: string
  price: {
    amount: number
    duration: string
  }
  image: string
  availability: string
  location: string
  duration: string
  features: string[]
  provider: {
    name: string
    rating: number
    verified: boolean
  }
}

export interface Job {
  id: string
  title: string
  type: string
  department: string
  location: string
  experience: string
  salary: string
  deadline: string
  description: string
  requirements: string[]
  postedDate: string
}

export interface Event {
  id: string
  name: string
  description: string
  type: string
  date: string
  time: string
  venue: string
  speakers: string[]
  agenda: string[]
  registrationLink: string
  image: string
  mode: 'In-Person' | 'Virtual' | 'Hybrid'
}

// export interface Facility {
//   id: string
//   name: string
//   description: string
//   type: string
//   capacity: number
//   features: string[]
//   image: string
//   availability: string
// }
//
// export interface Review {
//   id: string
//   user: {
//     name: string
//     avatar: string
//   }
//   rating: number
//   comment: string
//   date: string
// }
//
// export interface Ranking {
//   rank: number
//   category: string
//   organization: string
//   year: string
//   description: string
// }
//
// export interface PlacementStats {
//   year: string
//   totalPlaced: number
//   averagePackage: string
//   highestPackage: string
//   companiesVisited: number
// }
//
// export interface TopRecruiter {
//   id: string
//   name: string
//   logo: string
//   description: string
//   offersCount: number
//   averagePackage: string
// }
//
// export interface Award {
//   id: string
//   title: string
//   organization: string
//   year: string
//   description: string
//   category: string
//   image: string
// }
//
// export interface Membership {
//   id: string
//   name: string
//   type: string
//   organization: string
//   since: string
//   logo: string
//   benefits: string[]
// }
//
// export interface Market {
//   id: string
//   name: string
//   description: string
//   share: number
//   growth: string
//   icon: string
// }

export interface Industry {
  id: string
  name: string
  contribution: string
  partners: number
  projects: number
}

// export interface Certification {
//   id: string
//   name: string
//   issuer: string
//   date: string
//   validity: string
//   description: string
//   issuedBy: string
//   validUntil: string
//   logo: string
// }
//
// export interface Compliance {
//   id: string
//   title: string
//   status: 'compliant' | 'in-progress' | 'pending'
//   lastAudit: string
//   nextAudit: string
//   authority: string
// }
//
// export interface QualityMetric {
//   id: string
//   name: string
//   value: string
//   target: string
//   trend: 'up' | 'down' | 'stable'
// }
//
// export interface Scholarship {
//   id: string
//   name: string
//   description: string
//   amount: string
//   eligibility: string[]
//   deadline: string
//   totalBeneficiaries: number
//   category: string
//   applicationLink: string
// }

export interface Location {
  id: string
  name: string
  type: 'headquarters' | 'campus' | 'office' | 'center'
  address: {
    street: string
    city: string
    state: string
    country: string
    postalCode: string
  }
  contact: {
    phone: string
    email: string
    website?: string
  }
  facilities: string[]
  image: string
  coordinates: {
    lat: number
    lng: number
  }
}

export type TabType = 'home' | 'about' | 'courses' | 'facilities' | 'faculty' | 'products' | 'services' | 'jobs' | 'events' | 'contact' | 'reviews'
