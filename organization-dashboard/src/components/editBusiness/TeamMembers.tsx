'use client';

import React, { useState } from 'react';
import { Tab } from '@headlessui/react';
import { TeamMember, TeamInvitation } from '@/types/business';
import TeamCard from './view/TeamCard';
import PendingInviteTeamList from './view/PendingInviteTeamList';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Team() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [pendingInvitations, setPendingInvitations] = useState<TeamInvitation[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [error, setError] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!inviteEmail) {
      setError('Please enter an email address');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    // Check if email is already invited
    if (pendingInvitations.some(invite => invite.email === inviteEmail)) {
      setError('This email has already been invited');
      return;
    }

    // Check if email is already a team member
    if (teamMembers.some(member => member.email === inviteEmail)) {
      setError('This email is already a team member');
      return;
    }

    // Create new invitation
    const newInvitation: TeamInvitation = {
      id: `invite-${Date.now()}`,
      email: inviteEmail,
      name: inviteEmail.split('@')[0], // Temporary name from email
      designation: 'Member',
      department: 'General',
      token: `token-${Date.now()}`,
      sentAt: new Date().toISOString(),
    };

    setPendingInvitations([...pendingInvitations, newInvitation]);
    setInviteEmail('');
  };

  const handleDeleteMember = async (memberId: string): Promise<void> => {
    setTeamMembers(teamMembers.filter(member => member.id !== memberId));
  };

  const handleResendInvitation = async (invitationId: string): Promise<void> => {
    setPendingInvitations(prevInvitations =>
      prevInvitations.map(invite =>
        invite.id === invitationId
          ? { ...invite, sentAt: new Date().toISOString() }
          : invite
      )
    );
  };

  const handleDeleteInvitation = async (invitationId: string): Promise<void> => {
    setPendingInvitations(prevInvitations =>
      prevInvitations.filter(invite => invite.id !== invitationId)
    );
  };

  const handleAcceptInvitation = async (invitationId: string): Promise<void> => {
    const invitation = pendingInvitations.find(invite => invite.id === invitationId);
    if (!invitation) return;

    // Create new team member from invitation
    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name: invitation.name,
      email: invitation.email,
      designation: invitation.designation,
      department: invitation.department,
      profilePhoto: '',
      latestDegree: '',
      experience: '',
    };

    // Add to team members and remove from pending invitations
    setTeamMembers([...teamMembers, newMember]);
    setPendingInvitations(prevInvitations =>
      prevInvitations.filter(invite => invite.id !== invitationId)
    );
  };

  return (
    <div className="space-y-6">
      
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-gray-100 p-1">
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-white text-blue-700 shadow'
                  : 'text-gray-700 hover:bg-white/[0.12] hover:text-blue-600'
              )
            }
          >
            Team Members
          </Tab>
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-white text-blue-700 shadow'
                  : 'text-gray-700 hover:bg-white/[0.12] hover:text-blue-600'
              )
            }
          >
            Pending Invitations
          </Tab>
        </Tab.List>
        <Tab.Panels className="mt-2">
          <Tab.Panel>
            <div className="space-y-6">
              <div className="mt-5 bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-base font-semibold leading-6 text-gray-900">Invite Team Member</h3>
                  <div className="mt-2 max-w-xl text-sm text-gray-500">
                    <p>Enter the email address of the person you want to invite to your team.</p>
                  </div>
                  <form onSubmit={handleInvite} className="mt-5 sm:flex sm:items-center">
                    <div className="w-full sm:max-w-xs">
                      <label htmlFor="email" className="sr-only">
                        Email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                        placeholder="Enter email address"
                      />
                      {error && (
                        <p className="mt-2 text-sm text-red-600">
                          {error}
                        </p>
                      )}
                    </div>
                    <div className="mt-3 sm:ml-4 sm:mt-0">
                      <button
                        type="submit"
                        className="mt-1 inline-flex w-full justify-center rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
                      >
                        Send Invitation
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {teamMembers.length === 0 ? (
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
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No team members</h3>
                  <p className="mt-1 text-sm text-gray-500">Get started by inviting a new team member.</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {teamMembers.map((member) => (
                    <TeamCard
                      key={member.id}
                      member={member}
                      onDelete={handleDeleteMember}
                    />
                  ))}
                </div>
              )}
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <PendingInviteTeamList
              invitations={pendingInvitations}
              onResend={handleResendInvitation}
              onDelete={handleDeleteInvitation}
              onAccept={handleAcceptInvitation}
            />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
} 