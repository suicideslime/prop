import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';

interface Property {
  id: string;
  title: string;
  description: string;
  price_per_night: number;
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
  showLoading?: boolean;
}

export function PropertyCard({ property, view, onClick, showLoading = false }: PropertyCardProps) {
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

  const imageUrl =
    property.images && property.images.length > 0
      ? property.images[0]
      : '/placeholder-property.jpg';

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (showLoading) return;

    onClick?.();
    router.push(`/properties/${property.id}`);
  };

  const PriceTag = (
    <p className="text-xl font-bold mt-2">
      {formatPrice(property.price_per_night)}
      <span className="ml-1 text-sm font-medium text-muted-foreground">/ night</span>
    </p>
  );

  // List view
  if (view === 'list') {
    return (
      <div className="relative">
        <Card
          className={`flex overflow-hidden transition-all duration-300 cursor-pointer h-48 ${
            showLoading ? 'opacity-75 pointer-events-none' : 'hover:shadow-lg hover:scale-[1.02]'
          }`}
          onClick={handleClick}
        >
          <div className="relative w-64 h-48 flex items-center justify-center bg-muted">
            {showLoading ? (
              <Icons.spinner className="h-6 w-6 animate-spin text-muted-foreground" />
            ) : (
              <img
                src={imageUrl}
                alt={property.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}
          </div>
          <div className="flex-1 p-6">
            {showLoading ? (
              <div className="flex items-center justify-center h-full">
                <Icons.spinner className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{property.title}</h3>
                    <p className="text-muted-foreground mt-1">{property.location}</p>
                  </div>
                  <Badge variant="secondary">{property.type}</Badge>
                </div>

                {PriceTag}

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
              </>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // Grid view
  return (
    <div className="relative">
      <Card
        className={`overflow-hidden transition-all duration-300 cursor-pointer h-full ${
          showLoading ? 'opacity-75 pointer-events-none' : 'hover:shadow-lg hover:scale-[1.02]'
        }`}
        onClick={handleClick}
      >
        <div className="relative aspect-video rounded-lg overflow-hidden flex items-center justify-center bg-muted">
          {showLoading ? (
            <Icons.spinner className="h-6 w-6 animate-spin text-muted-foreground" />
          ) : (
            <>
              <img
                src={imageUrl}
                alt={property.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <Badge variant="secondary" className="absolute top-4 right-4">
                {property.type}
              </Badge>
            </>
          )}
        </div>
        <div className="p-4">
          {showLoading ? (
            <div className="flex justify-center py-10">
              <Icons.spinner className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              <h3 className="text-lg font-semibold line-clamp-1">{property.title}</h3>
              <p className="text-muted-foreground text-sm mt-1 line-clamp-1">{property.location}</p>
              {PriceTag}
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
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
