'use client';

import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import type { ComplianceStandard, AddComplianceStandardDialogProps } from '@/types/business';

const initialFormState: Omit<ComplianceStandard, 'id' | 'createdAt' | 'updatedAt'> = {
  name: '',
  description: '',
  complianceLevel: 'Full Compliance',
  implementationDate: '',
  nextReviewDate: '',
  supportingDocuments: [],
};

const MAX_DESCRIPTION_CHARS = 1000;

export default function AddComplianceStandardDialog({ isOpen, onClose, onSubmit, initialData }: AddComplianceStandardDialogProps) {
  const [formData, setFormData] = useState<Omit<ComplianceStandard, 'id' | 'createdAt' | 'updatedAt'>>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newDocument, setNewDocument] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name,
          description: initialData.description,
          complianceLevel: initialData.complianceLevel,
          implementationDate: initialData.implementationDate,
          nextReviewDate: initialData.nextReviewDate,
          supportingDocuments: initialData.supportingDocuments,
        });
      } else {
        setFormData(initialFormState);
      }
      setError(null);
    } else {
      setFormData(initialFormState);
      setError(null);
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (!formData.name.trim()) {
        throw new Error('Standard name is required');
      }
      if (!formData.description.trim()) {
        throw new Error('Description is required');
      }
      if (!formData.implementationDate) {
        throw new Error('Implementation date is required');
      }

      await onSubmit(formData);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save standard');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddDocument = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newDocument.trim()) {
      e.preventDefault();
      setFormData(prev => ({
        ...prev,
        supportingDocuments: [...prev.supportingDocuments, newDocument.trim()]
      }));
      setNewDocument('');
    }
  };

  const handleRemoveDocument = (index: number) => {
    setFormData(prev => ({
      ...prev,
      supportingDocuments: prev.supportingDocuments.filter((_, i) => i !== index)
    }));
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-x-0 top-[80px] bottom-0 flex items-start justify-center p-4">
        <Dialog.Panel className="w-full max-w-2xl rounded-xl bg-white shadow-2xl max-h-[calc(100vh-120px)] flex flex-col">
          <div className="flex-none px-6 py-4 border-b border-gray-200">
            <Dialog.Title className="text-lg font-medium text-gray-900">
              {initialData ? 'Edit Compliance Standard' : 'Add Compliance Standard'}
            </Dialog.Title>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            <form id="standardForm" onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">{error}</h3>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Standard Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <span className="text-sm text-gray-500">
                    {formData.description.length}/{MAX_DESCRIPTION_CHARS}
                  </span>
                </div>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_DESCRIPTION_CHARS) {
                      handleInputChange(e);
                    }
                  }}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="complianceLevel" className="block text-sm font-medium text-gray-700">
                  Compliance Level
                </label>
                <select
                  id="complianceLevel"
                  name="complianceLevel"
                  value={formData.complianceLevel}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isSubmitting}
                >
                  <option value="Full Compliance">Full Compliance</option>
                  <option value="Partial Compliance">Partial Compliance</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Not Applicable">Not Applicable</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="implementationDate" className="block text-sm font-medium text-gray-700">
                    Implementation Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="implementationDate"
                    name="implementationDate"
                    value={formData.implementationDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="nextReviewDate" className="block text-sm font-medium text-gray-700">
                    Next Review Date
                  </label>
                  <input
                    type="date"
                    id="nextReviewDate"
                    name="nextReviewDate"
                    value={formData.nextReviewDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="supportingDocuments" className="block text-sm font-medium text-gray-700">
                  Supporting Documents
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    value={newDocument}
                    onChange={(e) => setNewDocument(e.target.value)}
                    onKeyDown={handleAddDocument}
                    placeholder="Press Enter to add a document"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                  <div className="mt-2 space-y-2">
                    {formData.supportingDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 rounded-md px-3 py-2">
                        <span className="text-sm text-gray-700">{doc}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveDocument(index)}
                          className="text-gray-400 hover:text-red-500"
                          disabled={isSubmitting}
                        >
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="flex-none px-6 py-4 border-t border-gray-200">
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="standardForm"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : (initialData ? 'Update' : 'Add')} Standard
              </button>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
} 