import React, { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { Scholarship, ScholarshipListProps } from '@/types/business';
import Image from 'next/image';

export default function ScholarshipList({ scholarships, onEdit, onDelete, isLoading }: ScholarshipListProps) {
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [scholarshipToDelete, setScholarshipToDelete] = useState<Scholarship | null>(null);

  const handleDelete = async (scholarship: Scholarship) => {
    setScholarshipToDelete(scholarship);
    setDeleteError(null);
  };

  const confirmDelete = async () => {
    if (!scholarshipToDelete) return;

    try {
      await onDelete(scholarshipToDelete.id);
      setScholarshipToDelete(null);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : 'Failed to delete scholarship');
    }
  };

  const formatDate = (dateString: string) => {
    // If the date is already in DD/MM/YYYY format, return it
    if (dateString.includes('/')) return dateString;
    
    // Otherwise, convert from ISO format to DD/MM/YYYY
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const activeScholarships = scholarships.filter(s => new Date(s.applicationEndDate.split('/').reverse().join('-')) >= new Date());
  const pastScholarships = scholarships.filter(s => new Date(s.applicationEndDate.split('/').reverse().join('-')) < new Date());

  return (
    <div className="space-y-6">
      {activeScholarships.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Active Scholarships</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeScholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 p-4"
              >
                {scholarship.certificateImage && (
                  <div className="relative h-48 mb-4">
                    <Image
                      src={scholarship.certificateImage}
                      alt={`${scholarship.title} Certificate`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                )}
                
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{scholarship.title}</h4>
                      <p className="text-sm text-gray-500">{scholarship.provider}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Active
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Amount:</span> ₹{scholarship.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Awards:</span> {scholarship.numberOfAwards}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Type:</span>{' '}
                      {scholarship.type.charAt(0) + scholarship.type.slice(1).toLowerCase().replace('_', ' ')}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Application Period:</span>{' '}
                      {formatDate(scholarship.applicationStartDate)} - {formatDate(scholarship.applicationEndDate)}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onEdit(scholarship)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      disabled={isLoading}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(scholarship)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      disabled={isLoading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pastScholarships.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Past Scholarships</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pastScholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 p-4"
              >
                {scholarship.certificateImage && (
                  <div className="relative h-48 mb-4">
                    <Image
                      src={scholarship.certificateImage}
                      alt={`${scholarship.title} Certificate`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                )}
                
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{scholarship.title}</h4>
                      <p className="text-sm text-gray-500">{scholarship.provider}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      Past
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Amount:</span> ₹{scholarship.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Awards:</span> {scholarship.numberOfAwards}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Type:</span>{' '}
                      {scholarship.type.charAt(0) + scholarship.type.slice(1).toLowerCase().replace('_', ' ')}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Application Period:</span>{' '}
                      {formatDate(scholarship.applicationStartDate)} - {formatDate(scholarship.applicationEndDate)}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onEdit(scholarship)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      disabled={isLoading}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(scholarship)}
                      className="flex-1 inline-flex items-center justify-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      disabled={isLoading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Dialog
        open={!!scholarshipToDelete}
        onClose={() => setScholarshipToDelete(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm rounded-lg bg-white p-6 shadow-xl">
            <Dialog.Title className="text-lg font-medium text-gray-900">
              Delete Scholarship
            </Dialog.Title>

            <div className="mt-4">
              <p className="text-sm text-gray-500">
                Are you sure you want to delete this scholarship? This action cannot be undone.
              </p>
            </div>

            {deleteError && (
              <div className="mt-4 rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{deleteError}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setScholarshipToDelete(null)}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50"
                disabled={isLoading}
              >
                Delete
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
} 