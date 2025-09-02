export interface Property {
  idProperty: string;
  idOwner: string;
  name: string;
  address: string;
  price: number;
  image: string;
  codeInternal: string;
  year: number;
  createdAt: string;
  updatedAt: string;
  ownerName: string;
  ownerAddress: string;
  ownerPhoto: string;
}

export interface PropertyFilter {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
  year?: number;
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PropertyListResponse {
  items: Property[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
} 