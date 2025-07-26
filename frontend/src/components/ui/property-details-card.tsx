import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';

interface PropertyDetailsCardProps {
  property: {
    id: string;
    title: string;
    description: string;
    amenities: string[];
    type?: string;
    location?: string;
    price?: number;
    bedrooms?: number;
    bathrooms?: number;
    area?: number;
  };
  showAmenities?: boolean;
  showBasicInfo?: boolean;
  className?: string;
}

export function PropertyDetailsCard({ 
  property, 
  showAmenities = true, 
  showBasicInfo = true,
  className = ""
}: PropertyDetailsCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
              {property.title}
            </CardTitle>
            {property.type && (
              <Badge variant="secondary" className="mb-2">
                {property.type}
              </Badge>
            )}
          </div>
          {property.price && (
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                {formatPrice(property.price)}
              </div>
              <div className="text-sm text-gray-500">per month</div>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Description */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Icons.info className="w-5 h-5 text-blue-600" />
            Description
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Basic Property Information */}
        {showBasicInfo && (property.bedrooms || property.bathrooms || property.area) && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Icons.home className="w-5 h-5 text-green-600" />
              Property Details
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.bedrooms && (
                <div className="flex items-center gap-2">
                  <Icons.bed className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{property.bedrooms} Bedrooms</span>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-2">
                  <Icons.bath className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{property.bathrooms} Bathrooms</span>
                </div>
              )}
              {property.area && (
                <div className="flex items-center gap-2">
                  <Icons.ruler className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{property.area} sq ft</span>
                </div>
              )}
              {property.location && (
                <div className="flex items-center gap-2">
                  <Icons.mapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{property.location}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Amenities */}
        {showAmenities && property.amenities && property.amenities.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Icons.checkCircle className="w-5 h-5 text-purple-600" />
              Amenities & Features
            </h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                >
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
} 