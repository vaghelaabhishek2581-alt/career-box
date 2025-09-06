import React, { useState } from 'react';
import { TeamMember } from '@/types/business';

interface TeamCardProps {
  member: TeamMember;
  onDelete: (id: string) => Promise<void>;
}

export default function TeamCard({ member, onDelete }: TeamCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDelete = async () => {
    try {
      await onDelete(member.id);
      setShowDeleteDialog(false);
    } catch (error) {
      console.error('Failed to delete team member:', error);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 relative group">
        {/* Remove button - visible on hover */}
        <button
          onClick={() => setShowDeleteDialog(true)}
          className="absolute top-3 right-3 p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:outline-none"
          aria-label="Remove member"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <div className="flex flex-col items-center">
          {/* Profile Image */}
          <div className="h-[140px] w-[140px] rounded-full bg-gray-100 flex items-center justify-center mb-4">
            {member.profilePhoto ? (
              <img
                src={member.profilePhoto}
                alt={member.name}
                className="h-[140px] w-[140px] rounded-full object-cover"
              />
            ) : (
              <span className="text-3xl font-medium text-gray-500">
                {member.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          
          {/* User Details */}
          <div className="text-center space-y-1">
            <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
            <p className="text-sm font-medium text-blue-600">{member.designation}</p>
            <p className="text-sm text-gray-600">{member.department}</p>
            
            {member.latestDegree && (
              <p className="text-sm text-gray-500">{member.latestDegree}</p>
            )}
            
            {member.experience && (
              <p className="text-sm text-gray-500">{member.experience} years of Experience</p>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Remove Team Member</h3>
              <p className="mt-2 text-sm text-gray-500">
                Are you sure you want to remove {member.name} from the team? This action cannot be undone.
              </p>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowDeleteDialog(false)}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
} 