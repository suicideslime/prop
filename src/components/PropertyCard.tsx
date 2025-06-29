import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import PropertyImageGallery from "./property/PropertyImageGallery";
import PropertyDetails from "./property/PropertyDetails";
import PropertyPrice from "./property/PropertyPrice";
import { Heart, Star, CheckCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";

export interface PropertyData {
  id: string;
  title: string;
  address: string;
  location?: string;
  description?: string;
  price: number;
  images: string[];
  beds: number;
  baths: number;
  size: number | string;
  favorite: boolean;
  rating?: number;
  totalReviews?: number;
  propertyType: string;
  accepts_installments?: boolean;
  allows_room_sharing?: boolean;
  isLocationHidden?: boolean;
  lat?: number;
  lng?: number;
  amenities?: string[];
  reviews?: number;
  listed_date?: string;
  isVerified?: boolean;
  verificationStatus?: string;
  ownerId?: string; // Added property
  ownerName?: string; // Added property
  ownerAvatar?: string; // Added property
  verification_documents?: any[]; // Added property
}

interface PropertyCardProps {
  property: PropertyData;
  isAuthenticated?: boolean;
  featured?: boolean;
}

const PropertyCard = ({ 
  property, 
  isAuthenticated = false, 
  featured = false 
}: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(property.favorite);
  const [isProcessingFavorite, setIsProcessingFavorite] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  
  // Fetch property rating
  const { data: ratingData } = useQuery({
    queryKey: ["propertyRating", property.id],
    queryFn: async () => {
      // Get average rating
      // TODO: Implement the logic to fetch the average rating from the backend
      const { data: avgRating, error: avgError } = await supabase
        .rpc('get_property_average_rating', { property_id: property.id });
        
      if (avgError) throw avgError;
      
      // Get review count
      // TODO: Implement the logic to fetch the review count from the backend
      const { data: reviewCount, error: countError } = await supabase
        .rpc('get_property_review_count', { property_id: property.id });
        
      if (countError) throw countError;
      
      return {
        rating: avgRating,
        totalReviews: reviewCount
      };
    },
    enabled: !!property.id
  });
  
  // Update property with rating data if available
  const propertyWithRating = {
    ...property,
    rating: ratingData?.rating || property.rating,
    totalReviews: ratingData?.totalReviews || property.totalReviews
  };

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to save properties",
        variant: "default",
      });
      return;
    }
    
    if (isProcessingFavorite) return;
    
    setIsProcessingFavorite(true);
    
    try {
      const newFavoriteState = !isFavorite;
      
      if (newFavoriteState) {
        // Add to favorites in database
        // TODO: Implement the logic to add a property to favorites in the backend
        const { error } = await supabase
          .from('property_favorites')
          .insert({ 
            user_id: user.id, 
            property_id: property.id 
          });
          
        if (error) throw error;
      } else {
        // Remove from favorites in database
        // TODO: Implement the logic to remove a property from favorites in the backend
        const { error } = await supabase
          .from('property_favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('property_id', property.id);
          
        if (error) throw error;
      }
    
      setIsFavorite(newFavoriteState);
      
      toast({
        title: newFavoriteState ? "Property Saved" : "Property Removed",
        description: newFavoriteState 
          ? "This property has been added to your saved list" 
          : "This property has been removed from your saved list",
        variant: "default",
      });
    } catch (error) {
      console.error("Error updating favorite status:", error);
      toast({
        title: "Error",
        description: "Could not update favorite status. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessingFavorite(false);
    }
  };

  // Create a rating display component
  const RatingDisplay = () => {
    if (!propertyWithRating.rating || propertyWithRating.rating <= 0) {
      return null;
    }
    
    // Format the rating to have at most one decimal place
    const formattedRating = Number(propertyWithRating.rating).toFixed(1);
    
    return (
      <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-md flex items-center text-sm font-medium">
        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
        <span>{formattedRating}</span>
        {propertyWithRating.totalReviews && propertyWithRating.totalReviews > 0 && (
          <span className="text-gray-300 text-xs ml-1">({propertyWithRating.totalReviews})</span>
        )}
      </div>
    );
  };

  return (
    <Link to={`/property/${property.id}`} className="block group">
      <div className={`property-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full ${featured ? 'ring-2 ring-propitious-primary' : ''}`}>
        <div className="relative">
          <PropertyImageGallery
            images={property.images}
            propertyType={property.propertyType}
            isAuthenticated={!!user}
            isFavorite={isFavorite}
            onFavoriteClick={handleFavoriteClick}
          />
          
          <RatingDisplay />
          
          {featured && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-propitious-primary">Featured</Badge>
            </div>
          )}
          
          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
            {property.accepts_installments && (
              <Badge variant="outline" className="bg-white/80 border-green-500 text-green-700">
                Installments
              </Badge>
            )}
            
            {property.allows_room_sharing && (
              <Badge variant="outline" className="bg-white/80 border-blue-500 text-blue-700">
                Room Sharing
              </Badge>
            )}
            
            {property.isVerified && (
              <Badge variant="outline" className="bg-white/80 border-green-500 text-green-700 flex items-center gap-1">
                <CheckCircle className="h-3 w-3 fill-green-500 text-white" />
                Verified
              </Badge>
            )}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
          </div>

          <PropertyDetails
            title={property.title}
            address={property.address}
            beds={property.beds}
            baths={property.baths}
            size={property.size}
            rating={propertyWithRating.rating}
            totalReviews={propertyWithRating.totalReviews}
            isLocationHidden={property.isLocationHidden || false}
          />
          
          <div className="flex items-center justify-between">
            <PropertyPrice price={property.price} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
