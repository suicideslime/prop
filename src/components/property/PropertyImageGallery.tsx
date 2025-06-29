
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";

interface PropertyImageGalleryProps {
  images: string[];
  propertyType?: string;
  isAuthenticated?: boolean;
  isFavorite?: boolean;
  onFavoriteClick?: (e: React.MouseEvent) => void;
}

const PropertyImageGallery = ({
  images,
  propertyType = "standard",
  isAuthenticated = false,
  isFavorite = false,
  onFavoriteClick = () => {},
}: PropertyImageGalleryProps) => {
  return (
    <div className="relative">
      <div className="aspect-video bg-gray-200 overflow-hidden">
        <img
          src={images[0] || '/placeholder.svg'}
          alt="Property"
          className="w-full h-full object-cover"
        />
      </div>
      
      {isAuthenticated && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white"
          onClick={onFavoriteClick}
        >
          <Heart 
            className={`h-5 w-5 ${isFavorite ? 'fill-propitious-primary text-propitious-primary' : 'text-gray-600'}`} 
          />
        </Button>
      )}

      {propertyType === "premium" && (
        <Badge 
          className="absolute top-3 left-3 bg-propitious-secondary text-white" 
          variant="default"
        >
          Premium
        </Badge>
      )}
    </div>
  );
};

export default PropertyImageGallery;
