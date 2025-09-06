import React from 'react';
import { Infrastructure } from '@/types/business';

interface InfrastructureCardProps {
  infrastructure: Infrastructure;
  onEdit: (infrastructure: Infrastructure) => void;
  onDelete: (id: string) => void;
}

export default function InfrastructureCard({ infrastructure, onEdit, onDelete }: InfrastructureCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{infrastructure.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{infrastructure.description}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(infrastructure)}
            className="text-gray-400 hover:text-gray-500"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(infrastructure.id)}
            className="text-gray-400 hover:text-red-500"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-900">Specifications</h3>
        <div className="mt-1 flex flex-wrap gap-1">
          {infrastructure.specifications.map((spec, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {infrastructure.images && infrastructure.images.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-900">Images</h3>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {infrastructure.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${infrastructure.name} image ${index + 1}`}
                className="w-full h-32 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 