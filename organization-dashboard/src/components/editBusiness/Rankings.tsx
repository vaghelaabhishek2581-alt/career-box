'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Ranking } from '@/types/business';
import AddRankingDialog from './dialog/AddRankingDialog';
import RankingList from './view/RankingList';

interface RankingsProps {
  rankings: Ranking[];
  onUpdate: (rankings: Ranking[]) => Promise<void>;
}

export default function Rankings({ rankings, onUpdate }: RankingsProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingRanking, setEditingRanking] = useState<Ranking | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localRankings, setLocalRankings] = useState<Ranking[]>(rankings);

  // Update local state when prop changes
  useEffect(() => {
    setLocalRankings(rankings);
  }, [rankings]);

  const handleAddRanking = useCallback(async (newRanking: Omit<Ranking, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const ranking: Ranking = {
        ...newRanking,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedRankings = [...localRankings, ranking];
      setLocalRankings(updatedRankings);
      await onUpdate(updatedRankings);
      setIsAddDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add ranking');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localRankings, onUpdate]);

  const handleEditRanking = useCallback(async (updatedData: Omit<Ranking, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingRanking) return;

    setIsLoading(true);
    setError(null);
    try {
      const updatedRanking: Ranking = {
        ...updatedData,
        id: editingRanking.id,
        createdAt: editingRanking.createdAt,
        updatedAt: new Date().toISOString(),
      };

      const updatedRankings = localRankings.map((ranking) =>
        ranking.id === updatedRanking.id ? updatedRanking : ranking
      );
      setLocalRankings(updatedRankings);
      await onUpdate(updatedRankings);
      setEditingRanking(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update ranking');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [editingRanking, localRankings, onUpdate]);

  const handleDeleteRanking = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedRankings = localRankings.filter((ranking) => ranking.id !== id);
      setLocalRankings(updatedRankings);
      await onUpdate(updatedRankings);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete ranking');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localRankings, onUpdate]);

  const handleCloseDialog = useCallback(() => {
    setIsAddDialogOpen(false);
    setEditingRanking(null);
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
          Add Ranking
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

      <RankingList
        rankings={localRankings}
        onEdit={setEditingRanking}
        onDelete={handleDeleteRanking}
        isLoading={isLoading}
      />

      <AddRankingDialog
        isOpen={isAddDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleAddRanking}
      />

      <AddRankingDialog
        isOpen={!!editingRanking}
        onClose={handleCloseDialog}
        onSubmit={handleEditRanking}
        initialData={editingRanking || undefined}
      />
    </div>
  );
} 