
import { Button } from "@/components/ui/button";
import { Map, Grid } from "lucide-react";

interface PropertyMapToggleProps {
  showMap?: boolean;
  onToggleView?: () => void;
  isMapView?: boolean;
  onToggle?: () => void;
}

const PropertyMapToggle = ({ 
  showMap, 
  onToggleView,
  isMapView,
  onToggle 
}: PropertyMapToggleProps) => {
  // Use either the old props or the new props
  const isMap = isMapView !== undefined ? isMapView : showMap;
  const handleToggle = onToggle || onToggleView;
  
  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        className={`flex items-center ${isMap ? '' : 'bg-gray-100'}`}
        onClick={handleToggle}
      >
        {isMap ? (
          <>
            <Grid className="h-4 w-4 mr-1" /> 
            <span>Grid View</span>
          </>
        ) : (
          <>
            <Map className="h-4 w-4 mr-1" />
            <span>Map View</span>
          </>
        )}
      </Button>
    </div>
  );
};

export default PropertyMapToggle;
