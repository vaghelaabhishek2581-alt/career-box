/* eslint-disable @typescript-eslint/no-explicit-any */
import { Course, BulkCourseUpload, BulkCutoffUpdate } from '@/types/course'

export interface ValidationError {
  row: number
  field: string
  message: string
}

interface CourseUploadRow {
  title: string
  university: string
  location: string
  duration: string
  totalIntake: string
  managementQuota: string
  nriQuota: string
  foreignQuota: string
  feesAmount: string
  feesDuration: string
  highestPackageAmount: string
  highestPackageType: string
  examsAccepted: string
  [key: string]: string
}

export function validateCourseUpload (
  data: CourseUploadRow[]
): BulkCourseUpload {
  const errors: ValidationError[] = []
  const courses: Partial<Course>[] = []

  data.forEach((row, index) => {
    const rowNumber = index + 2 // Adding 2 to account for header row and 1-based indexing
    const course: Partial<Course | any> = {}

    // Required string fields
    ;(
      [
        'department',
        'courseLevel',
        'courseProgram',
        'courseName',
        'specialization'
      ] as const
    ).forEach(field => {
      if (!row[field]) {
        errors.push({
          row: rowNumber,
          field,
          message: `${field} is required`
        })
      } else {
        course[field] = row[field]
      }
    })

    // Validate intake
    const intake = {
      total: parseInt(row.totalIntake),
      management: parseInt(row.managementQuota),
      nri: parseInt(row.nriQuota),
      foreign: parseInt(row.foreignQuota)
    }

    if (isNaN(intake.total) || intake.total <= 0) {
      errors.push({
        row: rowNumber,
        field: 'totalIntake',
        message: 'Total intake must be a positive number'
      })
    }

    if (isNaN(intake.management) || intake.management < 0) {
      errors.push({
        row: rowNumber,
        field: 'managementQuota',
        message: 'Management quota must be a non-negative number'
      })
    }

    const totalQuota = intake.management + intake.nri + intake.foreign
    if (totalQuota > intake.total) {
      errors.push({
        row: rowNumber,
        field: 'intake',
        message: 'Sum of quotas cannot exceed total intake'
      })
    }

    course.intake = intake

    // Validate fees
    if (!row.feesAmount || isNaN(parseFloat(row.feesAmount))) {
      errors.push({
        row: rowNumber,
        field: 'feesAmount',
        message: 'Fees amount is required and must be a number'
      })
    } else {
      course.fees = {
        amount: parseFloat(row.feesAmount),
        duration: row.feesDuration || 'per year'
      }
    }

    // Validate highest package
    if (
      !row.highestPackageAmount ||
      isNaN(parseFloat(row.highestPackageAmount))
    ) {
      errors.push({
        row: rowNumber,
        field: 'highestPackageAmount',
        message: 'Highest package amount is required and must be a number'
      })
    } else {
      course.highestPackage = {
        amount: row.highestPackageAmount,
        type: row.highestPackageType === 'CTC' ? 'CTC' : 'LPA'
      }
    }

    // Validate exams
    if (!row.examsAccepted) {
      errors.push({
        row: rowNumber,
        field: 'examsAccepted',
        message: 'At least one exam must be specified'
      })
    } else {
      course.examsAccepted = row.examsAccepted
        .split(',')
        .map((exam: string) => exam.trim())
    }

    // Add the course if there are no errors for this row
    if (!errors.some(error => error.row === rowNumber)) {
      courses.push(course)
    }
  })

  return { courses, errors: errors.length > 0 ? errors : undefined }
}

interface CutoffUploadRow {
  courseId: string
  year: string
  round: string
  general: string
  obc: string
  sc: string
  st: string
  ews: string
  pwd: string
}

export function validateCutoffUpload (data: CutoffUploadRow[]): {
  updates: BulkCutoffUpdate[]
  errors?: ValidationError[]
} {
  const errors: ValidationError[] = []
  const updates: BulkCutoffUpdate[] = []

  data.forEach((row, index) => {
    const rowNumber = index + 2
    const update: BulkCutoffUpdate = {
      courseId: row.courseId,
      cutoffs: [
        {
          year: row.year?.toString(),
          round: row.round?.toString(),
          general: row.general?.toString(),
          obc: row.obc?.toString(),
          sc: row.sc?.toString(),
          st: row.st?.toString(),
          ews: row.ews?.toString(),
          pwd: row.pwd?.toString(),
          updatedAt: ''
        }
      ]
    }

    // Validate required fields
    if (!row.courseId) {
      errors.push({
        row: rowNumber,
        field: 'courseId',
        message: 'Course ID is required'
      })
    }

    if (!row.year) {
      errors.push({
        row: rowNumber,
        field: 'year',
        message: 'Year is required'
      })
    }

    if (!row.round) {
      errors.push({
        row: rowNumber,
        field: 'round',
        message: 'Round is required'
      })
    }

    // Validate cutoff values
    ;(['general', 'obc', 'sc', 'st', 'ews', 'pwd'] as const).forEach(
      category => {
        const value = parseFloat(row[category])
        if (isNaN(value) || value < 0 || value > 100) {
          errors.push({
            row: rowNumber,
            field: category,
            message: `${category.toUpperCase()} cutoff must be between 0 and 100`
          })
        }
      }
    )

    // Add the update if there are no errors for this row
    if (!errors.some(error => error.row === rowNumber)) {
      updates.push(update)
    }
  })

  return { updates, errors: errors.length > 0 ? errors : undefined }
}
