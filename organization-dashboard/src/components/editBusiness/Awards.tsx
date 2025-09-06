'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Award, AwardsProps } from '@/types/business';
import AddAwardDialog from './dialog/AddAwardDialog';
import AwardList from './view/AwardList';

export default function Awards({ awards, onUpdate }: AwardsProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingAward, setEditingAward] = useState<Award | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localAwards, setLocalAwards] = useState<Award[]>(awards);

  // Update local state when prop changes
  useEffect(() => {
    setLocalAwards(awards);
  }, [awards]);

  const handleAddAward = useCallback(async (newAward: Omit<Award, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const award: Award = {
        ...newAward,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedAwards = [...localAwards, award];
      setLocalAwards(updatedAwards);
      await onUpdate(updatedAwards);
      setIsAddDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add award');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localAwards, onUpdate]);

  const handleEditAward = useCallback(async (updatedData: Omit<Award, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingAward) return;

    setIsLoading(true);
    setError(null);
    try {
      const updatedAward: Award = {
        ...updatedData,
        id: editingAward.id,
        createdAt: editingAward.createdAt,
        updatedAt: new Date().toISOString(),
      };

      const updatedAwards = localAwards.map((award) =>
        award.id === updatedAward.id ? updatedAward : award
      );
      setLocalAwards(updatedAwards);
      await onUpdate(updatedAwards);
      setEditingAward(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update award');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [editingAward, localAwards, onUpdate]);

  const handleDeleteAward = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedAwards = localAwards.filter((award) => award.id !== id);
      setLocalAwards(updatedAwards);
      await onUpdate(updatedAwards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete award');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localAwards, onUpdate]);

  const handleCloseDialog = useCallback(() => {
    setIsAddDialogOpen(false);
    setEditingAward(null);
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
          Add Award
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

      <AwardList
        awards={localAwards}
        onEdit={setEditingAward}
        onDelete={handleDeleteAward}
        isLoading={isLoading}
      />

      <AddAwardDialog
        isOpen={isAddDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleAddAward}
      />

      <AddAwardDialog
        isOpen={!!editingAward}
        onClose={handleCloseDialog}
        onSubmit={handleEditAward}
        initialData={editingAward || undefined}
      />
    </div>
  );
} 