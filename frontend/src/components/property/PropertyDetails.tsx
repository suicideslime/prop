
import React from 'react';
import { Building, Bed, Bath, ArrowsUpFromLine } from 'lucide-react';

interface PropertyDetailsProps {
  title?: string;
  address?: string;
  beds?: number;
  baths?: number;
  size?: string | number;
  rating?: number;
  totalReviews?: number;
  isLocationHidden?: boolean;
  // Add the description prop that's being passed
  description?: string;
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({
  title,
  address,
  beds,
  baths,
  size,
  rating,
  totalReviews,
  isLocationHidden,
  description
}) => {
  // Convert size to a string, handling both number and string inputs
  const formattedSize = typeof size === 'number' ? `${size} sqm` : size;

  return (
    <div className="space-y-4">
      {/* Basic details */}
      <div className="flex flex-col space-y-2 text-gray-600">
        {address && (
          <div className="flex items-center text-sm">
            <Building className="h-4 w-4 mr-2 text-propitious-primary" />
            <span className="line-clamp-1">{address}</span>
          </div>
        )}
        
        {(beds || baths || size) && (
          <div className="flex items-center space-x-4 text-sm">
            {beds && (
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-2 text-propitious-primary" />
                <span>{beds} Beds</span>
              </div>
            )}
            
            {baths && (
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-2 text-propitious-primary" />
                <span>{baths} Baths</span>
              </div>
            )}
            
            {size && (
              <div className="flex items-center">
                <ArrowsUpFromLine className="h-4 w-4 mr-2 text-propitious-primary" />
                <span>{formattedSize}</span>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Description section */}
      {description && (
        <div className="pt-4 border-t">
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-gray-600 whitespace-pre-line">{description}</p>
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;
