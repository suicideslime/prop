
import { useEffect, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import { MapPin } from "lucide-react";
import { PropertyData } from "./PropertyCard";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import GoogleMap from "./maps/GoogleMap";
import MapSetupInstructions from "./maps/MapSetupInstructions";

interface PropertyMapProps {
  property: PropertyData;
  isAuthenticated?: boolean;
}

const PropertyMap = ({ 
  property, 
  isAuthenticated = false,
}: PropertyMapProps) => {
  const { toast } = useToast();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  // Use property coordinates if available, otherwise use default Lagos coordinates
  const mapCenter = useMemo(() => {
    return {
      lat: property.lat || 6.5244,
      lng: property.lng || 3.3792
    };
  }, [property]);

  // Create marker for this property if coordinates exist
  const markers = useMemo(() => {
    if (!property.lat || !property.lng) return [];
    
    return [{
      position: { 
        lat: property.lat, 
        lng: property.lng 
      },
      title: property.title
    }];
  }, [property]);

  // Check if property has valid coordinates
  const hasValidCoordinates = !!property.lat && !!property.lng;
  
  return (
    <Card className="overflow-hidden shadow-sm border-gray-100">
      <CardHeader className="p-4 border-b flex justify-between items-center bg-white">
        <div className="flex items-center">
          <MapPin className="mr-2 h-5 w-5 text-propitious-primary" />
          <h3 className="font-semibold text-lg">Property Location</h3>
        </div>
      </CardHeader>
      
      {!apiKey && (
        <MapSetupInstructions className="p-4" />
      )}
      
      {apiKey && hasValidCoordinates ? (
        <GoogleMap 
          center={mapCenter}
          markers={markers}
          className="w-full h-[400px]"
          apiKey={apiKey}
        />
      ) : apiKey && (
        <div className="flex items-center justify-center bg-gray-50 h-[400px]">
          <div className="text-center p-6">
            <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="font-medium text-lg mb-2">Location Not Available</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Precise location information for this property is not available.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default PropertyMap;
