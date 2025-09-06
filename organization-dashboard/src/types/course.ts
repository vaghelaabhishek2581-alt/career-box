/* eslint-disable @typescript-eslint/no-explicit-any */
export type ViewMode = 'grid' | 'list'

export interface Intake {
  total: number
  management: number
  nri: number
  foreign: number
}

export interface Cutoff {
  year: string
  round: string
  general: string
  obc: string
  sc: string
  st: string
  ews: string
  pwd: string
  updatedAt: string
}

export interface Course {
  _id: string
  name: string
  description: string
  program: string
  level: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface BulkCourseUpload {
  courses: Partial<Course>[]
  errors?: ValidationError[]
}

export interface BulkCutoffUpdate {
  courseId: string
  cutoffs: Cutoff[]
}

export interface ValidationError {
  row: number
  field: string
  message: string
}

export interface CourseFilters {
  search: string
  duration?: string[]
  examType?: string[]
  fees?: {
    min: number
    max: number
  }
  rating?: number
  location?: string[]
  university?: string[]
}
