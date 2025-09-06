// types/organization.ts

export interface PageInfoPayload {
  organizationName: string
  organizationCategory: string
  publicUrl: string
  tagline: string
}

export interface SpecialtiesPayload {
  userId: string
  specialities: string[]
}

export interface StatutoryProfilePayload {
  CIN: string
  PAN: string
  GST: string
  TAN: string
  tradeLicenseNumber: string
  licenseExpiryDate: string
  MSMERegistrationNumber: string
  importExportCode: string
}

export interface DeleteDocumentPayload {
  documentType: string
}
