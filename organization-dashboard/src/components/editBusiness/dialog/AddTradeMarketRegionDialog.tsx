'use client';

import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import type { TradeMarketRegion, AddTradeMarketRegionDialogProps } from '@/types/business';

export default function AddTradeMarketRegionDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: AddTradeMarketRegionDialogProps) {
  const [formData, setFormData] = useState<TradeMarketRegion>({
    id: crypto.randomUUID(),
    region: '',
    marketShare: 0,
    tradeVolume: '0',
    tradeVolumeUnit: 'USD',
    keyProducts: [],
    tradePartners: [],
    tradeCertifications: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const [newKeyProduct, setNewKeyProduct] = useState('');
  const [newTradePartner, setNewTradePartner] = useState('');
  const [newTradeCertification, setNewTradeCertification] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleKeyProductKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newKeyProduct.trim()) {
      e.preventDefault();
      setFormData((prev) => ({
        ...prev,
        keyProducts: [...prev.keyProducts, newKeyProduct.trim()],
        updatedAt: new Date().toISOString(),
      }));
      setNewKeyProduct('');
    }
  };

  const handleTradePartnerKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTradePartner.trim()) {
      e.preventDefault();
      setFormData((prev) => ({
        ...prev,
        tradePartners: [...prev.tradePartners, newTradePartner.trim()],
        updatedAt: new Date().toISOString(),
      }));
      setNewTradePartner('');
    }
  };

  const handleTradeCertificationKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTradeCertification.trim()) {
      e.preventDefault();
      setFormData((prev) => ({
        ...prev,
        tradeCertifications: [...prev.tradeCertifications, newTradeCertification.trim()],
        updatedAt: new Date().toISOString(),
      }));
      setNewTradeCertification('');
    }
  };

  const removeKeyProduct = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      keyProducts: prev.keyProducts.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString(),
    }));
  };

  const removeTradePartner = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tradePartners: prev.tradePartners.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString(),
    }));
  };

  const removeTradeCertification = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tradeCertifications: prev.tradeCertifications.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString(),
    }));
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-lg w-full rounded-xl bg-white p-6 shadow-xl">
          <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">
            {initialData ? 'Edit Trade Market Region' : 'Add Trade Market Region'}
          </Dialog.Title>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="region" className="block text-sm font-medium text-gray-700">
                Region
              </label>
              <input
                type="text"
                id="region"
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="marketShare" className="block text-sm font-medium text-gray-700">
                  Market Share (%)
                </label>
                <input
                  type="number"
                  id="marketShare"
                  name="marketShare"
                  value={formData.marketShare}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="tradeVolume" className="block text-sm font-medium text-gray-700">
                  Trade Volume
                </label>
                <div className=" flex rounded-md shadow-sm">
                  <input
                    type="number"
                    id="tradeVolume"
                    name="tradeVolume"
                    value={formData.tradeVolume}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <select
                    id="tradeVolumeUnit"
                    name="tradeVolumeUnit"
                    value={formData.tradeVolumeUnit}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="keyProducts" className="block text-sm font-medium text-gray-700">
                Key Products
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  value={newKeyProduct}
                  onChange={(e) => setNewKeyProduct(e.target.value)}
                  onKeyDown={handleKeyProductKeyDown}
                  placeholder="Type and press Enter to add"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.keyProducts.map((product, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {product}
                      <button
                        type="button"
                        onClick={() => removeKeyProduct(index)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="tradePartners" className="block text-sm font-medium text-gray-700">
                Trade Partners
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  value={newTradePartner}
                  onChange={(e) => setNewTradePartner(e.target.value)}
                  onKeyDown={handleTradePartnerKeyDown}
                  placeholder="Type and press Enter to add"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.tradePartners.map((partner, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                    >
                      {partner}
                      <button
                        type="button"
                        onClick={() => removeTradePartner(index)}
                        className="ml-1 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="tradeCertifications" className="block text-sm font-medium text-gray-700">
                Trade Certifications
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  value={newTradeCertification}
                  onChange={(e) => setNewTradeCertification(e.target.value)}
                  onKeyDown={handleTradeCertificationKeyDown}
                  placeholder="Type and press Enter to add"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.tradeCertifications.map((certification, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    >
                      {certification}
                      <button
                        type="button"
                        onClick={() => removeTradeCertification(index)}
                        className="ml-1 text-purple-600 hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {initialData ? 'Update' : 'Add'} Region
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
} 