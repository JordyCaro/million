'use client';

import { useState, useEffect } from 'react';
import PropertyCard from '@/components/PropertyCard';
import PropertyFilters from '@/components/PropertyFilters';
import Pagination from '@/components/Pagination';
import PropertyDetailModal from '@/components/PropertyDetailModal';
import { propertyApi } from '@/lib/api';
import { Property, PropertyFilter } from '@/types/property';

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProperties, setTotalProperties] = useState(0);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [filters, setFilters] = useState<PropertyFilter>({});
  const [appliedFilters, setAppliedFilters] = useState<PropertyFilter>({});

  const pageSize = 12;

  useEffect(() => {
    loadProperties();
  }, [appliedFilters, currentPage]);

  const loadProperties = async () => {
    try {
      setLoading(true);
      const response = await propertyApi.getProperties({
        ...appliedFilters,
        page: currentPage,
        pageSize: pageSize
      });
      setProperties(response.items || []);
      setTotalPages(response.totalPages || 1);
      setTotalProperties(response.totalCount || 0);
    } catch (error) {
      console.error('Error loading properties:', error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters: PropertyFilter) => {
    setFilters(newFilters);
  };

  const handleSearch = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setFilters({});
    setAppliedFilters({});
    setCurrentPage(1);
  };

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <PropertyFilters 
            onFiltersChange={handleFiltersChange} 
            onSearch={handleSearch}
            onReset={handleReset}
            loading={loading} 
          />
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-gray-300">Loading properties...</span>
            </div>
          </div>
        ) : properties.length > 0 ? (
          <>
            <div className="mb-4 text-sm text-gray-400">
              Showing <span className="text-gray-200 font-medium">{properties.length}</span> of <span className="text-gray-200 font-medium">{totalProperties}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {properties.map((property) => (
                <PropertyCard 
                  key={property.idProperty} 
                  property={property} 
                  onViewDetails={() => handlePropertyClick(property)} 
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 text-gray-400">No properties found</div>
        )}
      </div>

      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          isOpen={!!selectedProperty}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
