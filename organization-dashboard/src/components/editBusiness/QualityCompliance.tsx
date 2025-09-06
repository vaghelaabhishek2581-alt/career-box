'use client';

import React, { useState, useEffect } from 'react';
import type { QualityCompliance as QualityComplianceType, QualityCertification, ComplianceStandard } from '@/types/business';
import QualityCertificateList from './view/QualityCertificateList';
import ComplianceStandardList from './view/ComplianceStandardList';
import AddQualityCertificateDialog from './dialog/AddQualityCertificateDialog';
import AddComplianceStandardDialog from './dialog/AddComplianceStandardDialog';
import ConfirmationDialog from '../common/ConfirmationDialog';
import {QualityComplianceProps} from '@/types/business';

const initialQualityCompliance: QualityComplianceType = {
  certifications: [],
  standards: [],
  policyStatement: '',
  qualityObjectives: [],
};

const MAX_POLICY_CHARS = 1000;

export default function QualityCompliance({ 
  qualityCompliance = initialQualityCompliance, 
  onUpdate = async () => {} 
}: QualityComplianceProps) {
  const [localData, setLocalData] = useState<QualityComplianceType>(qualityCompliance);
  const [isAddCertificateOpen, setIsAddCertificateOpen] = useState(false);
  const [isAddStandardOpen, setIsAddStandardOpen] = useState(false);
  const [editingCertificate, setEditingCertificate] = useState<QualityCertification | null>(null);
  const [editingStandard, setEditingStandard] = useState<ComplianceStandard | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deleteItemType, setDeleteItemType] = useState<'certificate' | 'standard' | null>(null);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newObjective, setNewObjective] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setLocalData(qualityCompliance);
  }, [qualityCompliance]);

  const handleAddCertificate = async (certificate: Omit<QualityCertification, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsSubmitting(true);
    try {
      const newCertificate: QualityCertification = {
        ...certificate,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedCertifications = editingCertificate
        ? localData.certifications.map(cert =>
            cert.id === editingCertificate.id ? { ...newCertificate, id: cert.id, createdAt: cert.createdAt } : cert
          )
        : [...localData.certifications, newCertificate];

      const updatedData = {
        ...localData,
        certifications: updatedCertifications,
      };

      setLocalData(updatedData);
      await onUpdate(updatedData);

      setIsAddCertificateOpen(false);
      setEditingCertificate(null);
    } catch (error) {
      console.error('Failed to save certificate:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddStandard = async (standard: Omit<ComplianceStandard, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsSubmitting(true);
    try {
      const newStandard: ComplianceStandard = {
        ...standard,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedStandards = editingStandard
        ? localData.standards.map(std =>
            std.id === editingStandard.id ? { ...newStandard, id: std.id, createdAt: std.createdAt } : std
          )
        : [...localData.standards, newStandard];

      const updatedData = {
        ...localData,
        standards: updatedStandards,
      };

      setLocalData(updatedData);
      await onUpdate(updatedData);

      setIsAddStandardOpen(false);
      setEditingStandard(null);
    } catch (error) {
      console.error('Failed to save standard:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditCertificate = (certificate: QualityCertification) => {
    setEditingCertificate(certificate);
    setIsAddCertificateOpen(true);
  };

  const handleEditStandard = (standard: ComplianceStandard) => {
    setEditingStandard(standard);
    setIsAddStandardOpen(true);
  };

  const handleDeleteCertificate = (id: string) => {
    setDeleteItemType('certificate');
    setDeleteItemId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteStandard = (id: string) => {
    setDeleteItemType('standard');
    setDeleteItemId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItemId || !deleteItemType) return;

    setIsSubmitting(true);
    try {
      const updatedData = {
        ...localData,
        certifications: deleteItemType === 'certificate' 
          ? localData.certifications.filter(cert => cert.id !== deleteItemId)
          : localData.certifications,
        standards: deleteItemType === 'standard'
          ? localData.standards.filter(std => std.id !== deleteItemId)
          : localData.standards,
      };

      setLocalData(updatedData);
      await onUpdate(updatedData);

      setIsDeleteDialogOpen(false);
      setDeleteItemType(null);
      setDeleteItemId(null);
    } catch (error) {
      console.error('Failed to delete item:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePolicyStatementChange = (value: string) => {
    if (value.length <= MAX_POLICY_CHARS) {
      const updatedData = {
        ...localData,
        policyStatement: value,
      };
      setLocalData(updatedData);
      setHasChanges(true);
    }
  };

  const handleAddObjective = () => {
    if (newObjective.trim()) {
      const updatedData = {
        ...localData,
        qualityObjectives: [...localData.qualityObjectives, newObjective.trim()],
      };
      setLocalData(updatedData);
      setNewObjective('');
      setHasChanges(true);
    }
  };

  const handleRemoveObjective = (index: number) => {
    const updatedData = {
      ...localData,
      qualityObjectives: localData.qualityObjectives.filter((_, i) => i !== index),
    };
    setLocalData(updatedData);
    setHasChanges(true);
  };

  const handleSaveChanges = async () => {
    setIsSubmitting(true);
    try {
      await onUpdate(localData);
      setHasChanges(false);
    } catch (error) {
      console.error('Failed to save changes:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Quality Certifications */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Quality Certifications</h3>
          <button
            type="button"
            onClick={() => {
              setEditingCertificate(null);
              setIsAddCertificateOpen(true);
            }}
            className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            + Add Certification
          </button>
        </div>

        <QualityCertificateList
          certificates={localData.certifications}
          onEdit={handleEditCertificate}
          onDelete={handleDeleteCertificate}
          isLoading={isSubmitting}
        />
      </div>

      {/* Compliance Standards */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Compliance Standards</h3>
          <button
            type="button"
            onClick={() => {
              setEditingStandard(null);
              setIsAddStandardOpen(true);
            }}
            className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            + Add Standard
          </button>
        </div>

        <ComplianceStandardList
          standards={localData.standards}
          onEdit={handleEditStandard}
          onDelete={handleDeleteStandard}
          isLoading={isSubmitting}
        />
      </div>

      {/* Quality Policy */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Policy</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="policyStatement" className="block text-sm font-medium text-gray-700">
                Policy Statement
              </label>
              <span className="text-sm text-gray-500">
                {localData.policyStatement.length}/{MAX_POLICY_CHARS}
              </span>
            </div>
            <textarea
              id="policyStatement"
              rows={4}
              value={localData.policyStatement}
              onChange={(e) => handlePolicyStatementChange(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm"
              placeholder="Enter your quality policy statement"
            />
          </div>

          <div>
            <label htmlFor="qualityObjectives" className="block text-sm font-medium text-gray-700 mb-1">
              Quality Objectives
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                id="qualityObjectives"
                value={newObjective}
                onChange={(e) => setNewObjective(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAddObjective();
                  }
                }}
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm"
                placeholder="Type an objective and press Enter"
              />
              <button
                type="button"
                onClick={handleAddObjective}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {localData.qualityObjectives.map((objective, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                >
                  {objective}
                  <button
                    type="button"
                    onClick={() => handleRemoveObjective(index)}
                    className="ml-2 text-blue-600 hover:text-blue-800 focus:outline-none"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Save Changes Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSaveChanges}
          disabled={!hasChanges || isSubmitting}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Dialogs */}
      <AddQualityCertificateDialog
        isOpen={isAddCertificateOpen}
        onClose={() => {
          setIsAddCertificateOpen(false);
          setEditingCertificate(null);
        }}
        onSubmit={handleAddCertificate}
        initialData={editingCertificate}
      />

      <AddComplianceStandardDialog
        isOpen={isAddStandardOpen}
        onClose={() => {
          setIsAddStandardOpen(false);
          setEditingStandard(null);
        }}
        onSubmit={handleAddStandard}
        initialData={editingStandard}
      />

      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setDeleteItemType(null);
          setDeleteItemId(null);
        }}
        onConfirm={handleConfirmDelete}
        title={`Delete ${deleteItemType === 'certificate' ? 'Certificate' : 'Standard'}`}
        message={`Are you sure you want to delete this ${deleteItemType}? This action cannot be undone.`}
        isLoading={isSubmitting}
      />
    </div>
  );
} 