import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import Loading from '../loading/loading';

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  amenities: string[];
  createdAt: string;
}

interface PropertyCardProps {
  property: Property;
  view: 'grid' | 'list';
  onClick?: () => void;
}

export function PropertyCard({ property, view, onClick }: PropertyCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const imageUrl = property.images && property.images.length > 0
    ? `http://localhost:3002/${property.images[0]}`
    : '/placeholder-property.jpg';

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

  if (view === 'list') {
    return (
      <div className="relative">
        <Card 
          className={`flex overflow-hidden transition-all duration-300 cursor-pointer ${
            isLoading 
              ? 'opacity-75 pointer-events-none' 
              : 'hover:shadow-lg hover:scale-[1.02]'
          }`}
          onClick={handleClick}
        >
          <div className="relative w-64 h-48 rounded-lg overflow-hidden">
            <img
              src={imageUrl}
              alt={property.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
          <div className="flex-1 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{property.title}</h3>
                <p className="text-muted-foreground mt-1">{property.location}</p>
              </div>
              <Badge variant="secondary">{property.type}</Badge>
            </div>
            <p className="text-2xl font-bold mt-2">{formatPrice(property.price)}</p>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-1">
                <Icons.bed className="h-4 w-4 text-muted-foreground" />
                <span>{property.bedrooms} beds</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.bath className="h-4 w-4 text-muted-foreground" />
                <span>{property.bathrooms} baths</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.ruler className="h-4 w-4 text-muted-foreground" />
                <span>{property.area} sq ft</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {property.amenities.slice(0, 3).map((amenity) => (
                <Badge key={amenity} variant="outline">
                  {amenity}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Listed {formatDate(property.createdAt)}
            </p>
          </div>
        </Card>
        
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

  return (
    <div className="relative">
      <Card 
        className={`overflow-hidden transition-all duration-300 cursor-pointer ${
          isLoading 
            ? 'opacity-75 pointer-events-none' 
            : 'hover:shadow-lg hover:scale-[1.02]'
        }`}
        onClick={handleClick}
      >
        <div className="relative aspect-video rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={property.title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <Badge
            variant="secondary"
            className="absolute top-4 right-4"
          >
            {property.type}
          </Badge>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold line-clamp-1">{property.title}</h3>
          <p className="text-muted-foreground text-sm mt-1 line-clamp-1">
            {property.location}
          </p>
          <p className="text-xl font-bold mt-2">{formatPrice(property.price)}</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1">
              <Icons.bed className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icons.bath className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icons.ruler className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{property.area} sq ft</span>
            </div>
          </div>
        </div>
      </Card>
      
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
