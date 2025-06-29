
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Share2, ArrowLeft } from "lucide-react";

interface PropertyHeaderProps {
  isFavorite?: boolean;
  onFavoriteClick?: () => void;
  onShare?: () => void;
  // Add missing props
  title?: string;
  address?: string;
  isLocationHidden?: boolean;
  isVerified?: boolean;
}

const PropertyHeader = ({ 
  isFavorite = false, 
  onFavoriteClick = () => {}, 
  onShare = () => {},
  title,
  address,
  isLocationHidden,
  isVerified
}: PropertyHeaderProps) => {
  return (
    <div className="mb-4">
      {title && <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>}
      {address && (
        <p className="text-gray-600 flex items-center">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {address}
          {isVerified && (
            <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Verified</span>
          )}
          {isLocationHidden && (
            <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">Location Hidden</span>
          )}
        </p>
      )}
      
      <div className="flex justify-between mt-4">
        <Link to="/properties">
          <Button variant="secondary" size="sm" className="flex items-center">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Properties
          </Button>
        </Link>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="icon"
            className={isFavorite ? 'bg-propitious-primary text-white' : ''}
            onClick={onFavoriteClick}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'fill-white' : ''}`} />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={onShare}
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;
