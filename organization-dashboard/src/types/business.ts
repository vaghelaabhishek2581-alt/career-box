export interface BusinessPageInfo {
  organizationName: string
  organizationCategory: string
  publicUrl: string
  tagline: string
  coverImage: string
  profileImage: string
}

export interface ImageEditDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (file: File) => void
  aspectRatio: number
  title: string
  minWidth?: number
  minHeight?: number
}

export interface CroppedAreaPixels {
  x: number
  y: number
  width: number
  height: number
}

export interface BusinessAward {
  name: string
  organization: string
  date: string
  category: string
  description: string
  imageUrl?: string
  verificationUrl?: string
}

export interface BusinessMembership {
  organizationName: string
  membershipType:
    | 'Professional'
    | 'Academic'
    | 'Industry'
    | 'Research'
    | 'Other'
  membershipId: string
  status: 'Active' | 'Pending' | 'Expired'
  startDate: string
  endDate?: string
  benefits: string
  certificateUrl?: string
  verificationUrl?: string
}

export interface BusinessTradeMarket {
  primaryMarket: 'Domestic' | 'International' | 'Both'
  businessScale: 'Local' | 'Regional' | 'National' | 'Global'
  marketDescription: string
  regions: TradeMarketRegion[]
  tradeVolume: string
  tradeVolumeUnit: string
  tradePartners: string[]
  tradeCertifications: string[]
}

export interface TradeMarketRegion {
  id: string
  region: string
  marketShare: number
  keyProducts: string[]
  tradeVolume: string
  tradeVolumeUnit: string
  tradePartners: string[]
  tradeCertifications: string[]
  createdAt: string
  updatedAt: string
}

export interface QualityCertification {
  id: string
  name: string
  issuingAuthority: string
  issueDate: string
  expiryDate?: string
  scope: string
  certificateUrl?: string
  verificationUrl?: string
  createdAt: string
  updatedAt: string
}

export interface ComplianceStandard {
  id: string
  name: string
  complianceLevel:
    | 'Full Compliance'
    | 'Partial Compliance'
    | 'In Progress'
    | 'Not Applicable'
  description: string
  implementationDate: string
  nextReviewDate?: string
  supportingDocuments: string[]
  createdAt: string
  updatedAt: string
}

export interface QualityCompliance {
  certifications: QualityCertification[]
  standards: ComplianceStandard[]
  policyStatement: string
  qualityObjectives: string[]
}

export interface BusinessScholarship {
  name: string
  category: string
  awardAmount: number
  numberOfAwards: number
  description: string
  applicationStartDate: string
  applicationEndDate: string
  eligibilityCriteria: string[]
  requiredDocuments: string[]
  applicationFormUrl?: string
}

export interface OrganizationDetailsInterface {
  organizationDetails: OrganizationBasicInfo
  specialities: string[]
  contactInformation: OrganizationContactInfo
}

export interface OrganizationBasicInfo {
  organizationType:
    | 'Private Limited'
    | 'Public Limited'
    | 'Partnership'
    | 'Proprietorship'
    | 'LLP'
    | 'Other'
  industry: string[]
  foundedYear: number
  companySize: CompanySize
  overview: string
}

export type CompanySize =
  | '1-10'
  | '11-50'
  | '51-200'
  | '201-500'
  | '501-1000'
  | '1001-5000'
  | '5001-10000'
  | '10000+'

export interface OrganizationContactInfo {
  primaryLocation: Address
  website?: string
  phoneNumber: {
    countryCode: string
    number: string
  }
  email: string
}

export interface BusinessAddress {
  id: string
  street: string
  city: string
  state: string
  country: string
  postalCode: string
  isPrimary: boolean
}

export interface StatutoryDocument {
  id: string
  documentType: string
  name: string
  url: string
  uploadDate?: string
  status?: 'pending' | 'verified' | 'rejected'
}

export interface DocumentType {
  value: string
  label: string
  required: boolean
}

export interface DocumentCategory {
  category: string
  documents: string[]
}

export const DOCUMENT_TYPES: DocumentType[] = [
  { value: 'pan', label: 'PAN Card', required: true },
  { value: 'gst', label: 'GST Certificate', required: true },
  {
    value: 'cin',
    label: 'CIN (Corporate Identity Number) / Organization Registration Number',
    required: true
  },
  { value: 'tan', label: 'TAN Number', required: true },
  { value: 'trade', label: 'Trade License', required: true },
  { value: 'msme', label: 'MSME Certificate', required: false },
  { value: 'iec', label: 'Import Export Certificate', required: false },
  {
    value: 'affiliation',
    label: 'Affiliation Certificate from Board/University',
    required: true
  },
  {
    value: 'aicte_ugc',
    label: 'AICTE/UGC Approval (for Higher Education)',
    required: true
  },
  { value: 'noc', label: 'NOC from State Government', required: true },
  {
    value: 'trust',
    label: 'Trust/Society Registration Certificate',
    required: true
  },
  {
    value: 'building_safety',
    label: 'Building Safety Certificate',
    required: true
  },
  { value: 'fire_safety', label: 'Fire Safety Certificate', required: true },
  { value: 'naac', label: 'NAAC Accreditation Certificate', required: true },
  {
    value: 'nba',
    label: 'NBA Accreditation (for Technical Courses)',
    required: true
  },
  { value: 'iso', label: 'ISO Certification', required: true },
  {
    value: 'regulatory_recognition',
    label: 'Recognition Certificates from Regulatory Bodies',
    required: true
  },
  {
    value: 'annual_compliance',
    label: 'Annual Compliance Reports',
    required: true
  },
  {
    value: 'environmental',
    label: 'Environmental Clearance Certificate',
    required: true
  },
  {
    value: 'sanitation',
    label: 'Sanitation & Health Certificates',
    required: true
  },
  {
    value: 'infrastructure',
    label: 'Infrastructure Compliance Report',
    required: true
  },
  { value: 'other', label: 'Other Document', required: false }
]

export const REQUIRED_DOCUMENTS: DocumentCategory[] = [
  {
    category: 'Essential Documents',
    documents: [
      'Affiliation Certificate from Board/University',
      'AICTE/UGC Approval (for Higher Education)',
      'NOC from State Government',
      'Trust/Society Registration Certificate',
      'Building Safety Certificate',
      'Fire Safety Certificate'
    ]
  },
  {
    category: 'Accreditation & Recognition',
    documents: [
      'NAAC Accreditation Certificate',
      'NBA Accreditation (for Technical Courses)',
      'ISO Certification',
      'Recognition Certificates from Regulatory Bodies'
    ]
  },
  {
    category: 'Compliance Documents',
    documents: [
      'Annual Compliance Reports',
      'Environmental Clearance Certificate',
      'Sanitation & Health Certificates',
      'Infrastructure Compliance Report'
    ]
  }
]

export interface Highlight {
  title: string
  value: string
}

export interface FeaturedImage {
  id: string
  url: string
  caption: string
  file?: File
}

export interface BusinessHighlights {
  highlights: Highlight[]
  featuredImages: FeaturedImage[]
}

export interface Button {
  id: string
  text: string
  url: string
}

export interface BusinessButtons {
  buttons: Button[]
}

export interface Address {
  _id: string
  addressType: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  isPrimary: boolean
}

export interface AddAddressDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (address: Address) => void
  initialData?: Address
  error?: string | null
}

export interface AddressCardProps {
  address: Address
  onEdit: (address: Address) => void
  onDelete: (id: string) => void
  onSetPrimary: (id: string) => void
}

export interface Facility {
  id: string
  name: string
  description: string
  capacity: string
  amenities: string[]
  images: string[]
  status: 'Active' | 'Under Maintenance' | 'Inactive'
}

export interface Infrastructure {
  id: string
  name: string
  description: string
  specifications: string[]
  images: string[]
  status: 'Active' | 'Under Maintenance' | 'Inactive'
}

export interface AddFacilityDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (facility: Facility) => void
  initialData?: Facility
  error?: string | null
}

export interface AddInfrastructureDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (infrastructure: Infrastructure) => void
  initialData?: Infrastructure
  error?: string | null
}

export interface FacilityCardProps {
  facility: Facility
  onEdit: (facility: Facility) => void
  onDelete: (id: string) => void
}

export interface InfrastructureCardProps {
  infrastructure: Infrastructure
  onEdit: (infrastructure: Infrastructure) => void
  onDelete: (id: string) => void
}

export interface PlacementCompany {
  id: string
  name: string
  industry: string
  packageOffered: string
  studentsHired: string
  logo: string
}

export interface PlacementCompanyCardProps {
  company: PlacementCompany
  onEdit: (company: PlacementCompany) => void
  onDelete: (id: string) => void
}

export interface AddPlacementCompanyDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (company: PlacementCompany) => void
  initialData?: PlacementCompany
  error?: string | null
}

export interface PlacementStatistics {
  year: string
  totalPlacements: string
  placementRate: string
  highestPackage: string
  companiesVisited: string
}

export interface AddPlacementStatsDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (stats: PlacementStatistics) => void
  initialData?: PlacementStatistics
  error?: string | null
}

export interface TeamMember {
  id: string
  userId?: string
  name: string
  email: string
  designation: string
  department: string
  profilePhoto?: string
  latestDegree?: string
  experience?: string
  status?: 'Active' | 'Inactive'
  joinedDate?: string
}

export interface TeamInvitation {
  id: string
  email: string
  name: string
  designation: string
  department: string
  token: string
  sentAt: string
}

export interface TeamCardProps {
  member: TeamMember
  onDelete: (id: string) => void
  onEdit: (member: TeamMember) => void
}

export interface PendingInviteTeamListProps {
  invitations: TeamInvitation[]
  onResendInvitation: (id: string) => void
  onDeleteInvitation: (id: string) => void
}

export interface AddTeamMemberDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (member: TeamMember) => void
  onInvite: (
    invitation: Omit<
      TeamInvitation,
      'id' | 'status' | 'sentDate' | 'expiryDate' | 'invitationToken'
    >
  ) => void
  error?: string | null
}

export enum RankingCategory {
  NATIONAL = 'NATIONAL',
  INTERNATIONAL = 'INTERNATIONAL',
  REGIONAL = 'REGIONAL',
  STATE = 'STATE',
  CITY = 'CITY',
  OTHER = 'OTHER'
}

export interface Ranking {
  id: string
  title: string
  type: string
  organization: string
  year: number
  rank: string
  description: string
  certificateImage: string
  verificationUrl: string
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export interface AddRankingDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    ranking: Omit<Ranking, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>
  initialData?: Ranking
}

export enum AwardCategory {
  EXCELLENCE = 'EXCELLENCE',
  INNOVATION = 'INNOVATION',
  LEADERSHIP = 'LEADERSHIP',
  QUALITY = 'QUALITY',
  SUSTAINABILITY = 'SUSTAINABILITY',
  OTHER = 'OTHER'
}

export interface Award {
  id: string
  title: string
  category: string
  issuer: string
  year: number
  description: string
  certificateImage: string
  verificationUrl: string
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export enum MembershipType {
  PROFESSIONAL = 'PROFESSIONAL',
  TRADE = 'TRADE',
  INDUSTRY = 'INDUSTRY',
  CERTIFICATION = 'CERTIFICATION',
  OTHER = 'OTHER'
}

export interface Membership {
  id: string
  organization: string
  type: string
  membershipNumber: string
  startDate: string
  endDate?: string
  description: string
  certificateImage: string
  verificationUrl: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export enum ScholarshipType {
  ACADEMIC = 'ACADEMIC',
  MERIT = 'MERIT',
  NEED_BASED = 'NEED_BASED',
  ATHLETIC = 'ATHLETIC',
  OTHER = 'OTHER'
}

export interface Scholarship {
  id: string
  title: string
  type: ScholarshipType
  provider: string
  year: number
  amount: number
  numberOfAwards: number
  description: string
  applicationStartDate: string
  applicationEndDate: string
  eligibilityCriteria: string[]
  requiredDocuments: string[]
  certificateImage: string
  verificationUrl: string
  applicationFormUrl?: string
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

// Dialog Props Interfaces
export interface AddAwardDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    award: Omit<Award, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>
  initialData?: Award
}

export interface AddMembershipDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    membership: Omit<Membership, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>
  initialData?: Membership
}

export interface AddScholarshipDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    scholarship: Omit<Scholarship, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>
  initialData?: Scholarship
}

// List Component Props Interfaces
export interface AwardListProps {
  awards: Award[]
  onEdit: (award: Award) => void
  onDelete: (id: string) => Promise<void>
  isLoading?: boolean
}

export interface MembershipListProps {
  memberships: Membership[]
  onEdit: (membership: Membership) => void
  onDelete: (id: string) => Promise<void>
  isLoading?: boolean
}

export interface ScholarshipListProps {
  scholarships: Scholarship[]
  onEdit: (scholarship: Scholarship) => void
  onDelete: (id: string) => Promise<void>
  isLoading?: boolean
}

// Main Component Props Interfaces
export interface AwardsProps {
  awards: Award[]
  onUpdate: (awards: Award[]) => Promise<void>
}

export interface MembershipsProps {
  memberships: Membership[]
  onUpdate: (memberships: Membership[]) => Promise<void>
}

export interface ScholarshipsProps {
  scholarships: Scholarship[]
  onUpdate: (scholarships: Scholarship[]) => Promise<void>
}

export interface AddTradeMarketRegionDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    region: Omit<TradeMarketRegion, 'id' | 'createdAt' | 'updatedAt'>
  ) => void
  initialData?: TradeMarketRegion | null
}

export interface TradeMarketRegionListProps {
  regions: TradeMarketRegion[]
  onEdit: (region: TradeMarketRegion) => void
  onDelete: (id: string) => void
  isLoading?: boolean
}

export interface TradeMarketsProps {
  tradeMarket: BusinessTradeMarket
  onUpdate: (tradeMarket: BusinessTradeMarket) => Promise<void>
}

// Dialog Props
export interface AddQualityCertificateDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    certificate: Omit<QualityCertification, 'id' | 'createdAt' | 'updatedAt'>
  ) => void
  initialData?: QualityCertification | null
}

export interface AddComplianceStandardDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (
    standard: Omit<ComplianceStandard, 'id' | 'createdAt' | 'updatedAt'>
  ) => void
  initialData?: ComplianceStandard | null
}

// List Props
export interface QualityCertificateListProps {
  certificates: QualityCertification[]
  onEdit: (certificate: QualityCertification) => void
  onDelete: (id: string) => void
  isLoading?: boolean
}

export interface ComplianceStandardListProps {
  standards: ComplianceStandard[]
  onEdit: (standard: ComplianceStandard) => void
  onDelete: (id: string) => void
  isLoading?: boolean
}

// Main Component Props
export interface QualityComplianceProps {
  qualityCompliance: QualityCompliance
  onUpdate: (qualityCompliance: QualityCompliance) => Promise<void>
}

export interface ConfirmationDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  isLoading?: boolean
}
