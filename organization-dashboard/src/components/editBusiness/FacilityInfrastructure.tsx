'use client';

import React, { useState } from 'react';
import { Tab, Dialog } from '@headlessui/react';
import { Facility, Infrastructure } from '@/types/business';
import FacilityCard from './view/FacilityCard';
import InfrastructureCard from './view/InfrastructureCard';
import AddFacilityDialog from './dialog/AddFacilityDialog';
import AddInfrastructureDialog from './dialog/AddInfrastructureDialog';

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function FacilityInfrastructure() {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [infrastructure, setInfrastructure] = useState<Infrastructure[]>([]);
  const [isFacilityDialogOpen, setIsFacilityDialogOpen] = useState(false);
  const [isInfrastructureDialogOpen, setIsInfrastructureDialogOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
  const [editingInfrastructure, setEditingInfrastructure] = useState<Infrastructure | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    type: 'facility' | 'infrastructure';
    id: string;
    name: string;
  } | null>(null);

  const handleAddFacility = (facility: Facility) => {
    // Only check for duplicates when adding a new facility
    if (!editingFacility) {
      const isDuplicate = facilities.some(
        f => f.name.toLowerCase() === facility.name.toLowerCase()
      );

      if (isDuplicate) {
        setError('A facility with this name already exists');
        return;
      }
    }

    if (editingFacility) {
      setFacilities(facilities.map(f => 
        f.id === editingFacility.id ? facility : f
      ));
    } else {
      setFacilities([...facilities, { ...facility, id: Date.now().toString() }]);
    }
    setIsFacilityDialogOpen(false);
    setEditingFacility(null);
    setError(null);
  };

  const handleAddInfrastructure = (infra: Infrastructure) => {
    // Only check for duplicates when adding a new infrastructure
    if (!editingInfrastructure) {
      const isDuplicate = infrastructure.some(
        i => i.name.toLowerCase() === infra.name.toLowerCase()
      );

      if (isDuplicate) {
        setError('An infrastructure with this name already exists');
        return;
      }
    }

    if (editingInfrastructure) {
      setInfrastructure(infrastructure.map(i => 
        i.id === editingInfrastructure.id ? infra : i
      ));
    } else {
      setInfrastructure([...infrastructure, { ...infra, id: Date.now().toString() }]);
    }
    setIsInfrastructureDialogOpen(false);
    setEditingInfrastructure(null);
    setError(null);
  };

  const handleEditFacility = (facility: Facility) => {
    setEditingFacility(facility);
    setIsFacilityDialogOpen(true);
  };

  const handleEditInfrastructure = (infra: Infrastructure) => {
    setEditingInfrastructure(infra);
    setIsInfrastructureDialogOpen(true);
  };

  const handleDeleteFacility = (id: string, name: string) => {
    setDeleteConfirmation({ type: 'facility', id, name });
  };

  const handleDeleteInfrastructure = (id: string, name: string) => {
    setDeleteConfirmation({ type: 'infrastructure', id, name });
  };

  const confirmDelete = () => {
    if (!deleteConfirmation) return;

    if (deleteConfirmation.type === 'facility') {
      setFacilities(facilities.filter(f => f.id !== deleteConfirmation.id));
    } else {
      setInfrastructure(infrastructure.filter(i => i.id !== deleteConfirmation.id));
    }
    setDeleteConfirmation(null);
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
            Facilities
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
            Infrastructure
          </Tab>
        </Tab.List>
        <Tab.Panels className="mt-6">
          <Tab.Panel>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilities.map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  onEdit={handleEditFacility}
                  onDelete={() => handleDeleteFacility(facility.id, facility.name)}
                />
              ))}
              <button
                onClick={() => {
                  setEditingFacility(null);
                  setError(null);
                  setIsFacilityDialogOpen(true);
                }}
                className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200"
              >
                <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="mt-2 text-sm font-medium text-gray-600">Add New Facility</span>
              </button>
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {infrastructure.map((infra) => (
                <InfrastructureCard
                  key={infra.id}
                  infrastructure={infra}
                  onEdit={handleEditInfrastructure}
                  onDelete={() => handleDeleteInfrastructure(infra.id, infra.name)}
                />
              ))}
              <button
                onClick={() => {
                  setEditingInfrastructure(null);
                  setError(null);
                  setIsInfrastructureDialogOpen(true);
                }}
                className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200"
              >
                <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="mt-2 text-sm font-medium text-gray-600">Add New Infrastructure</span>
              </button>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>

      <AddFacilityDialog
        isOpen={isFacilityDialogOpen}
        onClose={() => {
          setIsFacilityDialogOpen(false);
          setEditingFacility(null);
          setError(null);
        }}
        onSave={handleAddFacility}
        initialData={editingFacility || undefined}
        error={error}
      />

      <AddInfrastructureDialog
        isOpen={isInfrastructureDialogOpen}
        onClose={() => {
          setIsInfrastructureDialogOpen(false);
          setEditingInfrastructure(null);
          setError(null);
        }}
        onSave={handleAddInfrastructure}
        initialData={editingInfrastructure || undefined}
        error={error}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!deleteConfirmation}
        onClose={() => setDeleteConfirmation(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm w-full bg-white rounded-xl shadow-lg">
            <div className="p-6">
              <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
                Confirm Delete
              </Dialog.Title>
              
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete {deleteConfirmation?.name}? This action cannot be undone.
              </p>

              <div className="flex items-center justify-end gap-4">
                <button
                  onClick={() => setDeleteConfirmation(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  Delete
                </button>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
} 