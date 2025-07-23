import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';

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

  if (view === 'list') {
    return (
      <Link href={`/properties/${property.id}`}>
        <Card className="flex overflow-hidden hover:shadow-lg transition-shadow">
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
      </Link>
    );
  }

  return (
    <Link href={`/properties/${property.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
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
    </Link>
  );
}
