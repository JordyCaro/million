import { render, screen, fireEvent } from '@testing-library/react';
import PropertyCard from '../PropertyCard';
import { Property } from '@/types/property';

const mockProperty: Property = {
  idProperty: '1',
  idOwner: 'owner1',
  name: 'Test Property',
  address: '123 Test Street, Test City',
  price: 250000,
  image: 'https://example.com/image.jpg',
  codeInternal: 'PROP001',
  year: 2020,
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z',
  ownerName: 'John Doe',
  ownerAddress: '456 Owner Street',
  ownerPhoto: 'https://example.com/owner.jpg',
};

const mockOnViewDetails = jest.fn();

describe('PropertyCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders property information correctly', () => {
    render(<PropertyCard property={mockProperty} onViewDetails={mockOnViewDetails} />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('123 Test Street, Test City')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
    expect(screen.getByText('Built in 2020')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('PROP001')).toBeInTheDocument();
  });

  it('calls onViewDetails when view details button is clicked', () => {
    render(<PropertyCard property={mockProperty} onViewDetails={mockOnViewDetails} />);

    const viewDetailsButton = screen.getByText('View Details');
    fireEvent.click(viewDetailsButton);

    expect(mockOnViewDetails).toHaveBeenCalledWith(mockProperty);
  });

  it('displays placeholder when no image is provided', () => {
    const propertyWithoutImage = { ...mockProperty, image: '' };
    render(<PropertyCard property={propertyWithoutImage} onViewDetails={mockOnViewDetails} />);

    expect(screen.getByText('No image available')).toBeInTheDocument();
  });

  it('handles property without owner information', () => {
    const propertyWithoutOwner = { ...mockProperty, ownerName: '', ownerAddress: '' };
    render(<PropertyCard property={propertyWithoutOwner} onViewDetails={mockOnViewDetails} />);

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });
}); 