'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Scholarship, ScholarshipsProps } from '@/types/business';
import AddScholarshipDialog from './dialog/AddScholarshipDialog';
import ScholarshipList from './view/ScholarshipList';
import { AcademicCapIcon } from '@heroicons/react/24/outline';

export default function Scholarships({ scholarships, onUpdate }: ScholarshipsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingScholarship, setEditingScholarship] = useState<Scholarship | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localScholarships, setLocalScholarships] = useState<Scholarship[]>(scholarships);

  useEffect(() => {
    setLocalScholarships(scholarships);
  }, [scholarships]);

  const handleAddScholarship = useCallback(async (newScholarship: Omit<Scholarship, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    setError(null);
    try {
      // Validate required fields
      if (!newScholarship.title.trim()) throw new Error('Scholarship title is required');
      if (!newScholarship.provider.trim()) throw new Error('Provider name is required');
      if (!newScholarship.applicationStartDate) throw new Error('Start date is required');
      if (!newScholarship.applicationEndDate) throw new Error('End date is required');

      // Validate dates
      const startDate = new Date(newScholarship.applicationStartDate.split('/').reverse().join('-'));
      const endDate = new Date(newScholarship.applicationEndDate.split('/').reverse().join('-'));
      if (isNaN(startDate.getTime())) throw new Error('Invalid start date');
      if (isNaN(endDate.getTime())) throw new Error('Invalid end date');
      if (startDate > endDate) throw new Error('Start date cannot be after end date');

      const scholarship: Scholarship = {
        ...newScholarship,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedScholarships = [...localScholarships, scholarship];
      setLocalScholarships(updatedScholarships);
      await onUpdate(updatedScholarships);
      setIsDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add scholarship');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localScholarships, onUpdate]);

  const handleEditScholarship = useCallback((scholarship: Scholarship) => {
    setEditingScholarship(scholarship);
    setIsDialogOpen(true);
  }, []);

  const handleEditSubmit = useCallback(async (updatedData: Omit<Scholarship, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingScholarship) return;

    setIsLoading(true);
    setError(null);
    try {
      // Validate required fields
      if (!updatedData.title.trim()) throw new Error('Scholarship title is required');
      if (!updatedData.provider.trim()) throw new Error('Provider name is required');
      if (!updatedData.applicationStartDate) throw new Error('Start date is required');
      if (!updatedData.applicationEndDate) throw new Error('End date is required');

      // Validate dates
      const startDate = new Date(updatedData.applicationStartDate.split('/').reverse().join('-'));
      const endDate = new Date(updatedData.applicationEndDate.split('/').reverse().join('-'));
      if (isNaN(startDate.getTime())) throw new Error('Invalid start date');
      if (isNaN(endDate.getTime())) throw new Error('Invalid end date');
      if (startDate > endDate) throw new Error('Start date cannot be after end date');

      const updatedScholarship: Scholarship = {
        ...updatedData,
        id: editingScholarship.id,
        createdAt: editingScholarship.createdAt,
        updatedAt: new Date().toISOString(),
      };

      const updatedScholarships = localScholarships.map((scholarship) =>
        scholarship.id === updatedScholarship.id ? updatedScholarship : scholarship
      );
      setLocalScholarships(updatedScholarships);
      await onUpdate(updatedScholarships);
      setEditingScholarship(null);
      setIsDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update scholarship');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [editingScholarship, localScholarships, onUpdate]);

  const handleDeleteScholarship = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const scholarshipToDelete = localScholarships.find(s => s.id === id);
      if (!scholarshipToDelete) throw new Error('Scholarship not found');

      const updatedScholarships = localScholarships.filter((scholarship) => scholarship.id !== id);
      setLocalScholarships(updatedScholarships);
      await onUpdate(updatedScholarships);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete scholarship');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [localScholarships, onUpdate]);

  const handleCloseDialog = useCallback(() => {
    if (isLoading) return;
    setIsDialogOpen(false);
    setEditingScholarship(null);
    setError(null);
  }, [isLoading]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        
        <button
          type="button"
          onClick={() => setIsDialogOpen(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
          Add Scholarship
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

      {localScholarships.length === 0 && !isLoading ? (
        <div className="text-center py-12">
          <AcademicCapIcon
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No Scholarships</h3>
          <p className="text-sm text-gray-500">Add your first scholarship to get started.</p>
        </div>
      ) : (
        <ScholarshipList
          scholarships={localScholarships}
          onEdit={handleEditScholarship}
          onDelete={handleDeleteScholarship}
          isLoading={isLoading}
        />
      )}

      <AddScholarshipDialog
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={editingScholarship ? handleEditSubmit : handleAddScholarship}
        initialData={editingScholarship || undefined}
      />
    </div>
  );
} 