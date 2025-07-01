import { useRef, useEffect, useState } from 'react';
import { Loader, Map as MapIcon } from 'lucide-react';
import GoogleMapsScript from './GoogleMapsScript';
import MapDrawingTools from './MapDrawingTools';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface GoogleMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: Array<{
    position: { lat: number; lng: number };
    title?: string;
    data?: any;
  }>;
  className?: string;
  apiKey?: string;
  onBoundsChange?: (bounds: google.maps.LatLngBounds) => void;
  onMarkerClick?: (markerData: any) => void;
  enableDrawingTools?: boolean;
  onAreaDraw?: (area: google.maps.LatLngBounds | null) => void;
}

const GoogleMap = ({ 
  center, 
  zoom = 12,
  markers = [],
  className = "w-full h-[400px]",
  apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  onBoundsChange,
  onMarkerClick,
  enableDrawingTools = false,
  onAreaDraw
}: GoogleMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [scriptError, setScriptError] = useState(false);
  const [showDrawingTools, setShowDrawingTools] = useState(false);
  const markerRefs = useRef<(google.maps.Marker & {data?: any})[]>([]);

  // Initialize map when the script is loaded and the ref is available
  useEffect(() => {
    if (!isScriptLoaded || !mapRef.current || scriptError) return;

    try {
      // Create the map instance
      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
        ],
      });

      mapInstanceRef.current = mapInstance;

      // Add markers
      markers.forEach(marker => {
        const newMarker = new window.google.maps.Marker({
          position: marker.position,
          map: mapInstance,
          title: marker.title,
          // @ts-ignore - custom property
          data: marker.data
        });

        // Add click event to marker
        if (onMarkerClick) {
          newMarker.addListener('click', () => {
            onMarkerClick(newMarker.data);
          });
        }

        // Store marker reference
        markerRefs.current.push(newMarker);
      });

      // Set up bounds change listener for filtering
      if (onBoundsChange) {
        mapInstance.addListener('idle', () => {
          const bounds = mapInstance.getBounds();
          if (bounds) {
            onBoundsChange(bounds);
          }
        });
      }
    } catch (error) {
      console.error('Error initializing Google Map:', error);
    }
  }, [center, zoom, markers, isScriptLoaded, scriptError, onBoundsChange, onMarkerClick]);

  // Update markers if they change
  useEffect(() => {
    if (!isScriptLoaded || !mapInstanceRef.current) return;

    // Clear existing markers
    markerRefs.current.forEach(marker => marker.setMap(null));
    markerRefs.current = [];

    // Add new markers
    markers.forEach(marker => {
      const newMarker = new window.google.maps.Marker({
        position: marker.position,
        map: mapInstanceRef.current,
        title: marker.title,
        // @ts-ignore - custom property
        data: marker.data
      });

      // Add click event to marker
      if (onMarkerClick) {
        newMarker.addListener('click', () => {
          onMarkerClick(marker.data);
        });
      }

      markerRefs.current.push(newMarker);
    });
  }, [markers, isScriptLoaded, onMarkerClick]);

  // Handle area drawn by the drawing tools
  const handleAreaChange = (area: google.maps.LatLngBounds | null) => {
    if (onAreaDraw) {
      onAreaDraw(area);
    }
  };

  if (scriptError) {
    return (
      <div className={`${className} flex items-center justify-center bg-gray-100`}>
        <div className="text-center p-4">
          <p className="text-red-500">Failed to load Google Maps</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <GoogleMapsScript 
        apiKey={apiKey}
        onLoad={() => setIsScriptLoaded(true)}
        onError={() => setScriptError(true)}
        libraries={['places', 'drawing', 'geometry']}
      />
      
      <div className="relative">
        <div ref={mapRef} className={className} />
        
        {!isScriptLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80">
            <div className="flex flex-col items-center">
              <Loader className="h-6 w-6 animate-spin text-gray-500" />
              <span className="mt-2 text-sm text-gray-600">Loading map...</span>
            </div>
          </div>
        )}

        {enableDrawingTools && isScriptLoaded && mapInstanceRef.current && (
          <div className="absolute top-2 right-2 z-10">
            {showDrawingTools ? (
              <MapDrawingTools 
                map={mapInstanceRef.current} 
                onAreaChange={handleAreaChange}
              />
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      size="icon" 
                      variant="outline" 
                      className="h-8 w-8 bg-white"
                      onClick={() => setShowDrawingTools(true)}
                    >
                      <MapIcon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Drawing Tools</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default GoogleMap;
