'use client';

import { useState, useEffect } from 'react';
import { Search, DollarSign, X, MapPin, Home, Filter } from 'lucide-react';
import { propertyApi } from '@/lib/api';
import AutoCompleteInput from './AutoCompleteInput';
import { PropertyFilter } from '@/types/property';

interface PropertyFiltersProps {
  onFiltersChange: (filters: PropertyFilter) => void;
  onSearch: () => void;
  onReset: () => void;
  loading?: boolean;
}

export default function PropertyFilters({ onFiltersChange, onSearch, onReset, loading }: PropertyFiltersProps) {
  const [filters, setFilters] = useState<PropertyFilter>({});
  const [priceRanges, setPriceRanges] = useState<Array<{ label: string; min: number; max: number; count: number }>>([]);

  useEffect(() => {
    loadPriceRanges();
  }, []);

  const loadPriceRanges = async () => {
    try {
      const response = await propertyApi.getPriceRanges();
      setPriceRanges(response.ranges || []);
    } catch {}
  };

  const handleFilterChange = (key: keyof PropertyFilter, value: string | number | undefined) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceRangeChange = (range: { min: number; max: number }) => {
    const newFilters = { ...filters, minPrice: range.min, maxPrice: range.max };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4 text-gray-200">
        <Filter className="w-4 h-4" />
        <h2 className="text-lg font-medium">Filters</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Property Name</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Home className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Enter property name"
              value={filters.name || ''}
              onChange={(e) => handleFilterChange('name', e.target.value || undefined)}
              className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">City/Address</label>
          <AutoCompleteInput
            value={filters.address || ''}
            onChange={(value) => handleFilterChange('address', value || undefined)}
            placeholder="Enter city or address"
            icon={<MapPin className="w-4 h-4" />}
          />
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Min Price</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <DollarSign className="w-4 h-4" />
            </div>
            <input
              type="number"
              placeholder="0"
              value={filters.minPrice || ''}
              onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Max Price</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <DollarSign className="w-4 h-4" />
            </div>
            <input
              type="number"
              placeholder="Any"
              value={filters.maxPrice || ''}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {priceRanges.length > 0 && (
        <div className="mt-4">
          <div className="text-xs text-gray-400 mb-2">Quick price ranges</div>
          <div className="flex flex-wrap gap-2">
            {priceRanges.map((range, i) => (
              <button
                key={i}
                onClick={() => handlePriceRangeChange(range)}
                className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                  filters.minPrice === range.min && filters.maxPrice === range.max
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800'
                }`}
              >
                {range.label} ({range.count})
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-4">
        <button
          onClick={onSearch}
          disabled={loading}
          className="px-5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button
          onClick={() => { setFilters({}); onFiltersChange({}); onReset(); }}
          className="px-5 py-2 rounded-md bg-gray-700 hover:bg-gray-600 text-gray-100 text-sm"
        >
          <span className="inline-flex items-center gap-2"><X className="w-4 h-4" /> Reset</span>
        </button>
      </div>
    </div>
  );
} 