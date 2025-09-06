import React, { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { StudentInquiry, InquiryStatus } from '@/types/inquiry';

interface InquiryDetailsModalProps {
  inquiry: StudentInquiry;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (inquiryId: string, status: InquiryStatus) => Promise<void>;
  onAssign: (inquiryId: string, userId: string) => Promise<void>;
  onAddNote: (inquiryId: string, note: string, isInternal: boolean) => Promise<void>;
  onForward: (inquiryId: string, userIds: string[]) => Promise<void>;
}

export default function InquiryDetailsModal({
  inquiry,
  isOpen,
  onClose,
  onUpdateStatus,
  onAddNote,

}: InquiryDetailsModalProps) {
  const [newNote, setNewNote] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStatusUpdate = async (status: InquiryStatus) => {
    setIsSubmitting(true);
    try {
      await onUpdateStatus(inquiry._id, status);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setIsSubmitting(true);
    try {
      await onAddNote(inquiry._id, newNote, isInternalNote);
      setNewNote('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-start">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    Inquiry Details
                  </Dialog.Title>
                  <button
                    type="button"
                    className="rounded-md text-gray-400 hover:text-gray-500"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 space-y-6">
                  {/* Inquiry Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Student Name</h4>
                      <p className="mt-1 text-sm text-gray-900">{inquiry.studentName}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Email</h4>
                      <p className="mt-1 text-sm text-gray-900">{inquiry.email}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Phone</h4>
                      <p className="mt-1 text-sm text-gray-900">{inquiry.phone}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Subject</h4>
                      <p className="mt-1 text-sm text-gray-900">{inquiry.subject}</p>
                    </div>
                    <div className="col-span-2">
                      <h4 className="text-sm font-medium text-gray-500">Message</h4>
                      <p className="mt-1 text-sm text-gray-900">{inquiry.message}</p>
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="flex items-center space-x-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Status</h4>
                      <select
                        value={inquiry.status}
                        onChange={(e) => handleStatusUpdate(e.target.value as InquiryStatus)}
                        disabled={isSubmitting}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes Section */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Notes</h4>
                    <div className="space-y-4">
                      {inquiry.notes?.map((note) => (
                        <div
                          key={note._id}
                          className={`p-3 rounded-md ${
                            note.isInternal ? 'bg-gray-50' : 'bg-blue-50'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <p className="text-sm text-gray-900">{note.content}</p>
                            <span className="text-xs text-gray-500">
                              {new Date(note.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Note Form */}
                    <form onSubmit={handleAddNote} className="mt-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={newNote}
                          onChange={(e) => setNewNote(e.target.value)}
                          placeholder="Add a note..."
                          className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        />
                        <label className="flex items-center space-x-2 text-sm text-gray-700">
                          <input
                            type="checkbox"
                            checked={isInternalNote}
                            onChange={(e) => setIsInternalNote(e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>Internal Note</span>
                        </label>
                        <button
                          type="submit"
                          disabled={isSubmitting || !newNote.trim()}
                          className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50"
                        >
                          Add Note
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
