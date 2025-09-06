"use client";

import React, { useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Address } from "@/types/business";
import AddressCard from "./view/AddressCard";
import AddAddressDialog from "./dialog/AddAddressDialog";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  addOrganizationLocation,
  deleteOrganizationLocation,
  updateOrganizationLocation,
} from "@/store/slices/organizationSlice";

// Helper function to normalize address text
const normalizeAddress = (address: string): string => {
  return address
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "") // Remove all non-alphanumeric characters
    .replace(/\s+/g, "") // Remove all whitespace
    .trim();
};

// Helper function to check if addresses are duplicates
const isDuplicateAddress = (address1: Address, address2: Address) => {
  const normalizedAddress1 = normalizeAddress(address1.address);
  const normalizedAddress2 = normalizeAddress(address2.address);

  return (
    normalizedAddress1 === normalizedAddress2 &&
    address1.city.toLowerCase() === address2.city.toLowerCase() &&
    address1.state.toLowerCase() === address2.state.toLowerCase() &&
    address1.country.toLowerCase() === address2.country.toLowerCase() &&
    address1.zipCode === address2.zipCode
  );
};

export default function Locations() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | undefined>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const Locations = useAppSelector(
    (state) => state?.organization?.profile?.locations
  );
  useEffect(() => {
    if (Locations) {
      setAddresses(Locations);
    }
  }, [Locations]);
  const dispatch = useAppDispatch();
  const handleAddAddress = async (address: Address) => {
    if (editingAddress) {
      // For editing, check if the new address is a duplicate of any other address
      const isDuplicate = addresses.some(
        (a) => a._id !== editingAddress._id && isDuplicateAddress(a, address)
      );

      if (isDuplicate) {
        setError("This address already exists. Please modify the details.");
        return;
      }
      console.log(address);
      await dispatch(updateOrganizationLocation(address));
      setError(null);
    } else {
      // For new addresses, check if it's a duplicate
      const isDuplicate = addresses.some((a) => isDuplicateAddress(a, address));

      if (isDuplicate) {
        setError("This address already exists. Please modify the details.");
        return;
      }

      await dispatch(addOrganizationLocation(address));
      setError(null);
    }
    setIsDialogOpen(false);
    setEditingAddress(undefined);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setError(null);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setAddressToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (addressToDelete) {
      setAddresses((prev) => prev.filter((a) => a._id !== addressToDelete));
      setIsDeleteDialogOpen(false);
      setAddressToDelete(null);
      dispatch(deleteOrganizationLocation(addressToDelete));
    }
  };

  const handleSetPrimary = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        isPrimary: a._id === id,
      }))
    );
  };

  // Sort addresses to show primary address first
  const sortedAddresses = [...addresses].sort((a, b) => {
    if (a.isPrimary) return -1;
    if (b.isPrimary) return 1;
    return 0;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted with addresses:", addresses);
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Address Grid - Including Add New Address Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Add Address Card */}
          <div
            onClick={() => {
              setError(null);
              setIsDialogOpen(true);
            }}
            className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-6 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200"
          >
            <div className="flex flex-col items-center justify-center text-center">
              <svg
                className="h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Add New Address
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Click to add a new organization location
              </p>
            </div>
          </div>

          {/* Address Cards */}
          {sortedAddresses.map((address) => (
            <AddressCard
              key={`address-${address._id}`}
              address={address}
              onEdit={handleEditAddress}
              onDelete={handleDeleteClick}
              onSetPrimary={handleSetPrimary}
            />
          ))}
        </div>

        {/* Action Buttons
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
          >
            Save Changes
          </button>
        </div> */}
      </form>

      {/* Add/Edit Address Dialog */}
      <AddAddressDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setEditingAddress(undefined);
          setError(null);
        }}
        onSave={handleAddAddress}
        initialData={editingAddress}
        error={error}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setAddressToDelete(null);
        }}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-sm w-full bg-white rounded-xl shadow-lg">
            <div className="p-6">
              <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
                Delete Address
              </Dialog.Title>

              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete this address? This action cannot
                be undone.
              </p>

              <div className="flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsDeleteDialogOpen(false);
                    setAddressToDelete(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteConfirm}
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
