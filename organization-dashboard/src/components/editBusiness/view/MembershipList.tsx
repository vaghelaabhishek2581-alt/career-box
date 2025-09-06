import React, { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { Membership, MembershipListProps } from '@/types/business';
import Image from 'next/image';

export default function MembershipList({ memberships, onEdit, onDelete, isLoading }: MembershipListProps) {
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [membershipToDelete, setMembershipToDelete] = useState<Membership | null>(null);

  const handleDelete = async () => {
    if (!membershipToDelete) return;

    try {
      setDeleteError(null);
      await onDelete(membershipToDelete.id);
      setMembershipToDelete(null);
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete membership');
    }
  };

  const activeMemberships = memberships.filter(membership => membership.isActive);
  const inactiveMemberships = memberships.filter(membership => !membership.isActive);

  if (memberships.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No memberships</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by adding a new membership.</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        {activeMemberships.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Active Memberships</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeMemberships.map((membership) => (
                <div
                  key={membership.id}
                  className="relative bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
                >
                  {membership.certificateImage && (
                    <div className="relative h-48 bg-gray-100">
                      <Image
                        src={membership.certificateImage}
                        alt={membership.organization}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="text-lg font-medium text-gray-900">{membership.organization}</h4>
                    <p className="mt-1 text-sm text-gray-600">{membership.membershipNumber}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {membership.type.charAt(0) + membership.type.slice(1).toLowerCase().replace('_', ' ')}
                      {' • '}
                      {new Date(membership.startDate).toLocaleDateString()}
                      {membership.endDate && ` - ${new Date(membership.endDate).toLocaleDateString()}`}
                    </p>
                    {membership.description && (
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{membership.description}</p>
                    )}
                    <div className="mt-4 flex justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => onEdit(membership)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        disabled={isLoading}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setMembershipToDelete(membership)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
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

        {inactiveMemberships.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Inactive Memberships</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {inactiveMemberships.map((membership) => (
                <div
                  key={membership.id}
                  className="relative bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
                >
                  {membership.certificateImage && (
                    <div className="relative h-48 bg-gray-100">
                      <Image
                        src={membership.certificateImage}
                        alt={membership.organization}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="text-lg font-medium text-gray-900">{membership.organization}</h4>
                    <p className="mt-1 text-sm text-gray-600">{membership.membershipNumber}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {membership.type.charAt(0) + membership.type.slice(1).toLowerCase().replace('_', ' ')}
                      {' • '}
                      {new Date(membership.startDate).toLocaleDateString()}
                      {membership.endDate && ` - ${new Date(membership.endDate).toLocaleDateString()}`}
                    </p>
                    {membership.description && (
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{membership.description}</p>
                    )}
                    <div className="mt-4 flex justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => onEdit(membership)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        disabled={isLoading}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setMembershipToDelete(membership)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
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
      </div>

      <Dialog
        open={!!membershipToDelete}
        onClose={() => setMembershipToDelete(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-sm rounded bg-white p-6 shadow-xl">
            <Dialog.Title className="text-lg font-medium text-gray-900">
              Delete Membership
            </Dialog.Title>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete this membership? This action cannot be undone.
            </p>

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
                onClick={() => setMembershipToDelete(null)}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
} 