'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Membership, MembershipsProps } from '@/types/business';
import AddMembershipDialog from './dialog/AddMembershipDialog';
import MembershipList from './view/MembershipList';

export default function Memberships({ memberships, onUpdate }: MembershipsProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingMembership, setEditingMembership] = useState<Membership | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localMemberships, setLocalMemberships] = useState<Membership[]>(memberships);

  // Update local state when prop changes
  useEffect(() => {
    setLocalMemberships(memberships);
  }, [memberships]);

  const handleAddMembership = useCallback(async (newMembership: Omit<Membership, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const membership: Membership = {
        ...newMembership,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedMemberships = [...localMemberships, membership];
      setLocalMemberships(updatedMemberships);
      await onUpdate(updatedMemberships);
      setIsAddDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add membership');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localMemberships, onUpdate]);

  const handleEditMembership = useCallback(async (updatedData: Omit<Membership, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingMembership) return;

    setIsLoading(true);
    setError(null);
    try {
      const updatedMembership: Membership = {
        ...updatedData,
        id: editingMembership.id,
        createdAt: editingMembership.createdAt,
        updatedAt: new Date().toISOString(),
      };

      const updatedMemberships = localMemberships.map((membership) =>
        membership.id === updatedMembership.id ? updatedMembership : membership
      );
      setLocalMemberships(updatedMemberships);
      await onUpdate(updatedMemberships);
      setEditingMembership(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update membership');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [editingMembership, localMemberships, onUpdate]);

  const handleDeleteMembership = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedMemberships = localMemberships.filter((membership) => membership.id !== id);
      setLocalMemberships(updatedMemberships);
      await onUpdate(updatedMemberships);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete membership');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localMemberships, onUpdate]);

  const handleCloseDialog = useCallback(() => {
    setIsAddDialogOpen(false);
    setEditingMembership(null);
    setError(null);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <button
          onClick={() => setIsAddDialogOpen(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          disabled={isLoading}
        >
          <svg
            className="-ml-1 mr-2 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          Add Membership
        </button>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      <MembershipList
        memberships={localMemberships}
        onEdit={setEditingMembership}
        onDelete={handleDeleteMembership}
        isLoading={isLoading}
      />

      <AddMembershipDialog
        isOpen={isAddDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleAddMembership}
      />

      <AddMembershipDialog
        isOpen={!!editingMembership}
        onClose={handleCloseDialog}
        onSubmit={handleEditMembership}
        initialData={editingMembership || undefined}
      />
    </div>
  );
} 