import React, { useState } from 'react';
import { Ranking, RankingCategory } from '@/types/business';

interface RankingListProps {
  rankings: Ranking[];
  onEdit: (ranking: Ranking) => void;
  onDelete: (id: string) => Promise<void>;
  isLoading: boolean;
}

export default function RankingList({ rankings, onEdit, onDelete, isLoading }: RankingListProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const featuredRankings = rankings.filter(ranking => ranking.isFeatured);
  const regularRankings = rankings.filter(ranking => !ranking.isFeatured);

  const handleDelete = async (id: string) => {
    setDeleteError(null);
    try {
      await onDelete(id);
      setShowDeleteDialog(null);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : 'Failed to delete ranking');
      console.error('Failed to delete ranking:', error);
    }
  };

  const formatCategory = (category: RankingCategory) => {
    return category.charAt(0) + category.slice(1).toLowerCase();
  };

  const RankingCard = ({ ranking }: { ranking: Ranking }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 relative group">
      <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit(ranking)}
          className="p-1 text-gray-400 hover:text-blue-500 focus:outline-none"
          aria-label="Edit ranking"
          disabled={isLoading}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => setShowDeleteDialog(ranking.id)}
          className="p-1 text-gray-400 hover:text-red-500 focus:outline-none"
          aria-label="Delete ranking"
          disabled={isLoading}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <div className="flex items-start space-x-4">
        {ranking.certificateImage && (
          <div className="flex-shrink-0">
            <img
              src={ranking.certificateImage}
              alt={`${ranking.organization} certificate`}
              className="h-16 w-16 object-contain"
            />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">{ranking.title}</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              #{ranking.rank}
            </span>
          </div>
          <div className="flex items-center justify-between">
          <p className="mt-1 text-sm text-gray-500">{ranking.organization}</p>
          <p className="mt-1 text-sm text-gray-500">{ranking.year}</p>
          </div>
          <p className="mt-2 text-sm text-gray-600">{ranking.description}</p>
          <div className="mt-3 flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {formatCategory(ranking.type as RankingCategory)}
            </span>
            {ranking.verificationUrl && (
              <a
                href={ranking.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Verify
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Featured Rankings */}
      {featuredRankings.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Featured Rankings</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRankings.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </div>
      )}

      {/* Regular Rankings */}
      {regularRankings.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">All Rankings</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regularRankings.map((ranking) => (
              <RankingCard key={ranking.id} ranking={ranking} />
            ))}
          </div>
        </div>
      )}

      {/* No Rankings Message */}
      {rankings.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No rankings</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding a new ranking.</p>
        </div>
      )}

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
              <h3 className="mt-4 text-lg font-medium text-gray-900">Delete Ranking</h3>
              <p className="mt-2 text-sm text-gray-500">
                Are you sure you want to delete this ranking? This action cannot be undone.
              </p>
            </div>

            {deleteError && (
              <div className="mt-4 rounded-md bg-red-50 p-3">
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
                onClick={() => setShowDeleteDialog(null)}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(showDeleteDialog)}
                className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                disabled={isLoading}
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 