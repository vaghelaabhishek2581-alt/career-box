export type InquiryStatus = 'pending' | 'in_progress' | 'resolved' | 'closed';

export interface StudentInquiry {
  _id: string;
  studentName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  notes?: InquiryNote[];
  attachments?: string[];
}

export interface InquiryNote {
  _id: string;
  content: string;
  createdBy: string;
  createdAt: string;
  isInternal: boolean;
}

export interface InquiryFilter {
  status?: InquiryStatus;
  search?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  assignedTo?: string;
}

export interface InquiryAction {
  type: 'update_status' | 'assign' | 'add_note' | 'forward';
  inquiryId: string;
  data: {
    status?: InquiryStatus;
    assignedTo?: string;
    note?: string;
    isInternal?: boolean;
    forwardedTo?: string[];
  };
} 