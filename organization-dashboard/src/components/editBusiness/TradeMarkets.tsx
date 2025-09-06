'use client';

import React, { useState, useEffect } from 'react';
import type { TradeMarketRegion, BusinessTradeMarket, TradeMarketsProps } from '@/types/business';
import AddTradeMarketRegionDialog from './dialog/AddTradeMarketRegionDialog';
import TradeMarketRegionList from './view/TradeMarketRegionList';
import ConfirmationDialog from '@/components/common/ConfirmationDialog';

const defaultTradeMarket: BusinessTradeMarket = {
  primaryMarket: 'Domestic',
  businessScale: 'Local',
  marketDescription: '',
  regions: [],
  tradeVolume: '',
  tradeVolumeUnit: '',
  tradePartners: [],
  tradeCertifications: [],
};

const MAX_DESCRIPTION_LENGTH = 300;

export default function TradeMarkets({ tradeMarket, onUpdate }: TradeMarketsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<TradeMarketRegion | null>(null);
  const [regionToDelete, setRegionToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<BusinessTradeMarket>(tradeMarket || defaultTradeMarket);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (tradeMarket) {
      setFormData(tradeMarket);
      setCharCount(tradeMarket.marketDescription.length);
    }
  }, [tradeMarket]);

  const handleAddRegion = async (region: Omit<TradeMarketRegion, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setIsLoading(true);
      let updatedRegions: TradeMarketRegion[];
      
      if (selectedRegion) {
        // Update existing region
        updatedRegions = formData.regions.map(r => 
          r.id === selectedRegion.id 
            ? {
                ...region,
                id: r.id,
                createdAt: r.createdAt,
                updatedAt: new Date().toISOString(),
              }
            : r
        );
      } else {
        // Add new region
        const newRegion: TradeMarketRegion = {
          ...region,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        updatedRegions = [...formData.regions, newRegion];
      }

      const updatedTradeMarket = {
        ...formData,
        regions: updatedRegions,
      };
      await onUpdate(updatedTradeMarket);
      setFormData(updatedTradeMarket);
      setIsDialogOpen(false);
      setSelectedRegion(null);
    } catch (error) {
      console.error('Error updating region:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditRegion = (region: TradeMarketRegion) => {
    setSelectedRegion(region);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (regionId: string) => {
    setRegionToDelete(regionId);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!regionToDelete) return;
    
    try {
      setIsLoading(true);
      const updatedRegions = formData.regions.filter(region => region.id !== regionToDelete);
      const updatedTradeMarket = {
        ...formData,
        regions: updatedRegions,
      };
      await onUpdate(updatedTradeMarket);
      setFormData(updatedTradeMarket);
      setRegionToDelete(null);
    } catch (error) {
      console.error('Error deleting region:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedRegion(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'marketDescription') {
      // Limit the input to MAX_DESCRIPTION_LENGTH characters
      const truncatedValue = value.slice(0, MAX_DESCRIPTION_LENGTH);
      setCharCount(truncatedValue.length);
      setFormData(prev => ({
        ...prev,
        [name]: truncatedValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await onUpdate(formData);
    } catch (error) {
      console.error('Error updating trade market:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="primaryMarket" className="block text-sm font-medium text-gray-900">
              Primary Market
            </label>
            <select
              id="primaryMarket"
              name="primaryMarket"
              value={formData.primaryMarket}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
            >
              <option value="Domestic">Domestic</option>
              <option value="International">International</option>
              <option value="Both">Both</option>
            </select>
          </div>

          <div>
            <label htmlFor="businessScale" className="block text-sm font-medium text-gray-900">
              Business Scale
            </label>
            <select
              id="businessScale"
              name="businessScale"
              value={formData.businessScale}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
            >
              <option value="Local">Local</option>
              <option value="Regional">Regional</option>
              <option value="National">National</option>
              <option value="Global">Global</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="marketDescription" className="block text-sm font-medium text-gray-900">
            Market Description
          </label>
          <textarea
            id="marketDescription"
            name="marketDescription"
            value={formData.marketDescription}
            onChange={handleInputChange}
            rows={4}
            maxLength={MAX_DESCRIPTION_LENGTH}
            className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
          />
          <div className="mt-1 flex justify-end">
            <span className={`text-sm ${charCount >= MAX_DESCRIPTION_LENGTH ? 'text-red-500' : 'text-gray-500'}`}>
              {charCount}/{MAX_DESCRIPTION_LENGTH} characters
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Geographic Coverage</h2>
          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Region
          </button>
        </div>

        <TradeMarketRegionList
          regions={formData.regions}
          onEdit={handleEditRegion}
          onDelete={handleDeleteClick}
          isLoading={isLoading}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>

      <AddTradeMarketRegionDialog
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleAddRegion}
        initialData={selectedRegion}
      />

      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setRegionToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Region"
        message="Are you sure you want to delete this region? This action cannot be undone."
      />
    </div>
  );
} 