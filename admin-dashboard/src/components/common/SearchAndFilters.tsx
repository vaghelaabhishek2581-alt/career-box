import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

export interface FilterOption {
  value: string;
  label: string;
}

export interface DateRange {
  start: string;
  end: string;
}

export interface SearchFiltersProps {
  searchPlaceholder?: string;
  statusOptions: FilterOption[];
  onSearch: (searchTerm: string) => void;
  onStatusChange: (status: string) => void;
  onDateRangeChange: (dateRange: DateRange) => void;
  onClearFilters: () => void;
  showDateRange?: boolean;
  showMoreFilters?: boolean;
  minSearchLength?: number;
  additionalFilters?: {
    label: string;
    options: FilterOption[];
    onChange: (value: string) => void;
  }[];
}

export default function SearchAndFilters({
  searchPlaceholder = 'Search...',
  statusOptions,
  onSearch,
  onStatusChange,
  onDateRangeChange,
  onClearFilters,
  showDateRange = true,
  showMoreFilters = true,
  minSearchLength = 3,
  additionalFilters = []
}: SearchFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState<DateRange>({ start: '', end: '' });
  const [isMoreFiltersOpen, setIsMoreFiltersOpen] = useState(false);
  const [additionalFilterValues, setAdditionalFilterValues] = useState<Record<string, string>>(() => {
    // Initialize the values only once when the component mounts
    const initialValues: Record<string, string> = {};
    additionalFilters.forEach(filter => {
      initialValues[filter.label] = 'all';
    });
    return initialValues;
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length >= minSearchLength) {
        onSearch(searchTerm);
      } else if (searchTerm.length === 0) {
        onSearch('');
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, minSearchLength, onSearch]);

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    onStatusChange(value);
  };

  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    const newDateRange = { ...dateRange, [field]: value };
    setDateRange(newDateRange);
    onDateRangeChange(newDateRange);
  };

  const handleAdditionalFilterChange = (label: string, value: string) => {
    setAdditionalFilterValues(prev => ({ ...prev, [label]: value }));
    const filter = additionalFilters.find(f => f.label === label);
    if (filter) {
      filter.onChange(value);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setDateRange({ start: '', end: '' });
    const clearedValues: Record<string, string> = {};
    additionalFilters.forEach(filter => {
      clearedValues[filter.label] = 'all';
    });
    setAdditionalFilterValues(clearedValues);
    onClearFilters();
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchTerm.length > 0 && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}
          </div>
          {searchTerm.length > 0 && searchTerm.length < minSearchLength && (
            <p className="mt-1 text-sm text-gray-500">
              Please enter at least {minSearchLength} characters to search
            </p>
          )}
        </div>

        {/* Status Filter */}
        <div className="flex gap-4">
          <select
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* More Filters Button */}
          {showMoreFilters && (
            <button
              onClick={() => setIsMoreFiltersOpen(!isMoreFiltersOpen)}
              className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              <FunnelIcon className="w-5 h-5" />
              More Filters
            </button>
          )}
        </div>
      </div>

      {/* More Filters Panel */}
      {isMoreFiltersOpen && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Range Filters */}
            {showDateRange && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => handleDateRangeChange('start', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => handleDateRangeChange('end', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            )}

            {/* Additional Filters */}
            {additionalFilters.map((filter) => (
              <div key={filter.label}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {filter.label}
                </label>
                <select
                  value={additionalFilterValues[filter.label] || 'all'}
                  onChange={(e) => handleAdditionalFilterChange(filter.label, e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All {filter.label}</option>
                  {filter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleClearFilters}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 