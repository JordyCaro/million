'use client';

import { useState } from 'react';
import { MapPin, Eye, Heart, Share2, Star, Home, User } from 'lucide-react';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

export default function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatAddress = (address: string) => {
    const parts = address.split(',');
    return parts.length > 2 ? `${parts[0]}, ${parts[parts.length - 2]}, ${parts[parts.length - 1]}` : address;
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <div className="relative h-56">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse flex items-center justify-center">
            <Home className="w-10 h-10 text-gray-500" />
          </div>
        )}
        {!imageError ? (
          <img
            src={property.image}
            alt={property.name}
            onLoad={() => setImageLoaded(true)}
            onError={() => { setImageError(true); setImageLoaded(true); }}
            className={`w-full h-full object-cover ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
            <Home className="w-10 h-10 text-gray-500" />
          </div>
        )}

        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 text-gray-100 text-xs rounded">
          {property.codeInternal}
        </div>
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className={`p-1.5 rounded bg-black/60 text-gray-100 ${isLiked ? 'text-red-400' : ''}`}
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(window.location.href); }}
            className="p-1.5 rounded bg-black/60 text-gray-100"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-gray-100 font-medium line-clamp-2 mb-1">{property.name}</h3>
        <div className="flex items-center gap-1 text-gray-400 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{formatAddress(property.address)}</span>
        </div>

        <div className="flex items-center justify-between text-sm mb-3">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-4 h-4" />
            <span>4.8</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-gray-300" />
            </div>
            <span className="truncate max-w-[120px]">{property.ownerName}</span>
          </div>
        </div>

        <button
          onClick={() => onViewDetails(property)}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm"
        >
          <Eye className="w-4 h-4" /> View details
        </button>
      </div>
    </div>
  );
} 