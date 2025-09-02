import axios from 'axios';
import { Property, PropertyFilter, PropertyListResponse } from '@/types/property';

// Smart API URL detection
const getApiBaseUrl = (): string => {
  // First priority: Environment variable
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  
  // Second priority: Try to detect backend on common ports
  const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
  
  // Common backend ports to try
  const commonPorts = [5000, 5001, 7000, 7001, 8000, 8001];
  
  // Default to port 5000 (most common for .NET)
  return `http://${currentHost}:5000`;
};

const API_BASE_URL = getApiBaseUrl();

// Log the API URL being used (only in development)
if (process.env.NODE_ENV === 'development') {
  console.log(`🔗 Frontend connecting to backend at: ${API_BASE_URL}`);
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // Add timeout to prevent hanging requests
  timeout: 10000,
});

// Add request interceptor for better error handling
api.interceptors.request.use(
  (config) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    if (error.code === 'ECONNABORTED') {
      console.error('⏰ API Request timeout - Backend might not be running');
    } else if (error.response?.status === 0) {
      console.error('🔌 Cannot connect to backend - Check if it\'s running on the correct port');
    } else {
      console.error('❌ API Response Error:', error.response?.status, error.response?.data);
    }
    return Promise.reject(error);
  }
);

export const propertyApi = {
  // Get properties with filters
  getProperties: async (filters: PropertyFilter = {}): Promise<PropertyListResponse> => {
    const params = new URLSearchParams();
    
    if (filters.name) params.append('name', filters.name);
    if (filters.address) params.append('address', filters.address);
    if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.year) params.append('year', filters.year.toString());
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.pageSize) params.append('pageSize', filters.pageSize.toString());

    const response = await api.get(`/api/properties?${params.toString()}`);
    return response.data;
  },

  // Get available cities
  getCities: async (): Promise<{ cities: Array<{ city: string; count: number }> }> => {
    const response = await api.get('/api/properties/cities');
    return response.data;
  },

  // Get price ranges
  getPriceRanges: async (): Promise<{
    minPrice: number;
    maxPrice: number;
    avgPrice: number;
    totalProperties: number;
    ranges: Array<{ label: string; min: number; max: number; count: number }>;
  }> => {
    const response = await api.get('/api/properties/price-ranges');
    return response.data;
  },

  // Get property by ID
  getPropertyById: async (id: string): Promise<Property> => {
    const response = await api.get(`/api/properties/${id}`);
    return response.data;
  },

  // Get property by internal code
  getPropertyByCode: async (codeInternal: string): Promise<Property> => {
    const response = await api.get(`/api/properties/code/${codeInternal}`);
    return response.data;
  },

  // Get properties by owner
  getPropertiesByOwner: async (ownerId: string): Promise<Property[]> => {
    const response = await api.get(`/api/properties/owner/${ownerId}`);
    return response.data;
  },
};

export default api; 