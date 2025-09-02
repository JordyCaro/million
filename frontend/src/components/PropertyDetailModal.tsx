'use client';

import { useEffect, useState } from 'react';
import { X, MapPin, Calendar, User, Phone, Mail, Share2, Heart, Star } from 'lucide-react';
import { Property } from '@/types/property';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyDetailModal({ property, isOpen, onClose }: PropertyDetailModalProps) {
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!property || !isOpen) return null;

  const formatAddress = (address: string) => {
    const parts = address.split(',');
    return parts.length > 2 ? `${parts[0]}, ${parts[parts.length - 2]}, ${parts[parts.length - 1]}` : address;
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose}></div>
      <div className="relative max-w-4xl mx-auto my-10 bg-gray-900 border border-gray-700 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
          <div>
            <h2 className="text-lg font-medium text-gray-100">{property.name}</h2>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>{formatAddress(property.address)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsLiked(!isLiked)} className={`p-2 rounded bg-gray-800 border border-gray-700 ${isLiked ? 'text-red-400' : 'text-gray-200'}`}>
              <Heart className="w-4 h-4" />
            </button>
            <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="p-2 rounded bg-gray-800 border border-gray-700 text-gray-200">
              <Share2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="p-2 rounded bg-gray-800 border border-gray-700 text-gray-200">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="md:col-span-2">
            <img src={property.image} alt={property.name} className="w-full h-80 object-cover" />
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2 text-yellow-400">
              <Star className="w-4 h-4" /> <span className="text-sm">4.8</span>
            </div>
            <div className="text-sm text-gray-300">
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Built in {property.year}</div>
              <div className="mt-3 text-gray-400">{property.codeInternal}</div>
            </div>
            <div className="border-t border-gray-700 pt-4">
              <h3 className="text-sm font-medium text-gray-200 mb-2">Owner</h3>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                <div>
                  <div>{property.ownerName}</div>
                  <div className="text-gray-400">{property.ownerAddress}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Contact
                </button>
                <button className="px-3 py-2 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-100 text-sm inline-flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Message
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-700">
          <h3 className="text-sm font-medium text-gray-200 mb-2">Description</h3>
          <p className="text-sm text-gray-300 leading-6">
            Comfortable property located in a prime area, featuring modern finishes and well-distributed spaces suitable for daily living and entertaining.
          </p>
        </div>
      </div>
    </div>
  );
} 