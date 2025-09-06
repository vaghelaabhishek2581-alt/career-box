import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import { AddPlacementStatsDialogProps, PlacementStatistics } from '@/types/business';

export default function AddPlacementStatsDialog({
  isOpen,
  onClose,
  onSave,
  initialData,
  error
}: AddPlacementStatsDialogProps) {
  const [formData, setFormData] = useState<PlacementStatistics>({
    year: new Date().getFullYear().toString(),
    totalPlacements: '',
    placementRate: '',
    highestPackage: '',
    companiesVisited: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        year: new Date().getFullYear().toString(),
        totalPlacements: '',
        placementRate: '',
        highestPackage: '',
        companiesVisited: ''
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="relative z-50"
    >
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-start justify-center p-4 pt-20">
        <Dialog.Panel className="mx-auto max-w-md w-full bg-white rounded-xl shadow-lg">
          <div className="p-6">
            <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
              {initialData ? 'Edit Placement Statistics' : 'Add Placement Statistics'}
            </Dialog.Title>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="number"
                  id="year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="2000"
                  max={new Date().getFullYear()}
                />
              </div>

              <div>
                <label htmlFor="totalPlacements" className="block text-sm font-medium text-gray-700 mb-1">
                  Total Placements
                </label>
                <input
                  type="number"
                  id="totalPlacements"
                  value={formData.totalPlacements}
                  onChange={(e) => setFormData({ ...formData, totalPlacements: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="0"
                />
              </div>

              <div>
                <label htmlFor="placementRate" className="block text-sm font-medium text-gray-700 mb-1">
                  Placement Rate (%)
                </label>
                <input
                  type="number"
                  id="placementRate"
                  value={formData.placementRate}
                  onChange={(e) => setFormData({ ...formData, placementRate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="0"
                  max="100"
                  step="0.01"
                />
              </div>

              <div>
                <label htmlFor="highestPackage" className="block text-sm font-medium text-gray-700 mb-1">
                  Highest Package (LPA)
                </label>
                <input
                  type="number"
                  id="highestPackage"
                  value={formData.highestPackage}
                  onChange={(e) => setFormData({ ...formData, highestPackage: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label htmlFor="companiesVisited" className="block text-sm font-medium text-gray-700 mb-1">
                  Companies Visited
                </label>
                <input
                  type="number"
                  id="companiesVisited"
                  value={formData.companiesVisited}
                  onChange={(e) => setFormData({ ...formData, companiesVisited: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="flex items-center justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  {initialData ? 'Update Statistics' : 'Add Statistics'}
                </button>
              </div>
            </form>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
} 