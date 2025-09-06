import React from 'react';
import { TeamInvitation } from '@/types/business';

interface PendingInviteTeamListProps {
  invitations: TeamInvitation[];
  onResend: (invitationId: string) => Promise<void>;
  onDelete: (invitationId: string) => Promise<void>;
  onAccept: (invitationId: string) => Promise<void>;
}

export default function PendingInviteTeamList({
  invitations,
  onResend,
  onDelete,
  onAccept,
}: PendingInviteTeamListProps) {
  if (invitations.length === 0) {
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
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No pending invitations</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by inviting a new team member.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                  Profile
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                  User Details
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                  Sent Date
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invitations.map((invitation) => (
                <tr key={invitation.id}>
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                          <span className="text-gray-500 text-sm font-medium">
                            {invitation.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div>
                      <div className="font-medium text-gray-900">{invitation.name}</div>
                      <div className="text-gray-500">{invitation.email}</div>
                      <div className="text-gray-500">
                        {invitation.designation} • {invitation.department}
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {new Date(invitation.sentAt).toLocaleDateString()}
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => onAccept(invitation.id)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => onResend(invitation.id)}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        Resend
                      </button>
                      <button
                        onClick={() => onDelete(invitation.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 