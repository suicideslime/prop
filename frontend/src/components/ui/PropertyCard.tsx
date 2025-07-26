import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Property } from '../../types/property';
import Loading from '../loading/loading';

export interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Prevent multiple clicks while loading
    if (isLoading) return;
    
    setIsLoading(true);
    
    // Add a small delay to make the loading state visible
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Call the onClick prop if provided
    if (onClick) {
      onClick();
    } else {
      // Default navigation
      router.push(`/properties/${property.id}`);
    }
  };

  return (
    <div className="relative">
      <div
        className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 cursor-pointer ${
          isLoading 
            ? 'opacity-75 pointer-events-none' 
            : 'hover:shadow-lg hover:scale-[1.02]'
        }`}
        onClick={handleClick}
      >
        <div className="relative h-48">
          <Image
            src={property.images[0] || '/placeholder-property.jpg'}
            alt={property.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {property.title}
            </h3>
            <div className="flex items-center">
              <svg
                className="h-5 w-5 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 text-sm text-gray-600">
                {property.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            {property.location.city}, {property.location.country}
          </p>

          <div className="mt-2 flex items-center text-sm text-gray-500">
            <span>{property.bedrooms} beds</span>
            <span className="mx-2">•</span>
            <span>{property.bathrooms} baths</span>
            <span className="mx-2">•</span>
            <span>{property.maxGuests} guests</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <span className="text-lg font-semibold text-gray-900">
                ${property.pricePerNight}
              </span>
              <span className="text-sm text-gray-500"> / night</span>
            </div>
            <div className="flex items-center space-x-1">
              {property.amenities.slice(0, 3).map(amenity => (
                <span
                  key={amenity}
                  className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Loading Overlay */}
      {isLoading && (
        <Loading 
          variant="overlay" 
          size="md" 
          text="Loading property details..."
        />
      )}
    </div>
  );
} 