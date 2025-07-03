import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { MapPin, Locate } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

interface LocationFilterProps {
  onLocationChange: (location: string, radius?: number, coordinates?: { lat: number; lng: number }) => void;
  initialLocation?: string;
  initialRadius?: number;
}

const LocationFilter = ({ onLocationChange, initialLocation = "", initialRadius = 5 }: LocationFilterProps) => {
  const [location, setLocation] = useState(initialLocation);
  const [radius, setRadius] = useState(initialRadius); // km
  const [isOpen, setIsOpen] = useState(false);
  const [isGeolocationAvailable, setIsGeolocationAvailable] = useState(false);
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const autoCompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Check if geolocation is available
  useEffect(() => {
    if (navigator.geolocation) {
      setIsGeolocationAvailable(true);
    }
  }, []);

  // Initialize Google Places Autocomplete when script is loaded
  useEffect(() => {
    const initAutocomplete = () => {
      if (!inputRef.current || !window.google || !window.google.maps || !window.google.maps.places) return;
      
      autoCompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        types: ['geocode', 'establishment'],
        fields: ['geometry', 'name', 'formatted_address']
      });
      
      autoCompleteRef.current.addListener('place_changed', handlePlaceSelect);
    };

    if (window.google?.maps?.places) {
      initAutocomplete();
    } else {
      // Script might still be loading, let's check again in a bit
      const checkInterval = setInterval(() => {
        if (window.google?.maps?.places) {
          initAutocomplete();
          clearInterval(checkInterval);
        }
      }, 500);
      
      return () => clearInterval(checkInterval);
    }
  }, []);

  const handlePlaceSelect = () => {
    if (!autoCompleteRef.current) return;
    
    const place = autoCompleteRef.current.getPlace();
    if (place?.geometry?.location) {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      
      setCoordinates({ lat, lng });
      setLocation(place.formatted_address || place.name || "");
      
      // Notify parent component
      onLocationChange(
        place.formatted_address || place.name || "",
        radius,
        { lat, lng }
      );
    }
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          setCoordinates({ lat: latitude, lng: longitude });
          
          // Perform reverse geocoding to get address
          if (window.google?.maps?.Geocoder) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
              if (status === 'OK' && results && results[0]) {
                setLocation(results[0].formatted_address);
                onLocationChange(
                  results[0].formatted_address,
                  radius,
                  { lat: latitude, lng: longitude }
                );
              } else {
                setLocation("Current Location");
                onLocationChange(
                  "Current Location",
                  radius,
                  { lat: latitude, lng: longitude }
                );
              }
            });
          }
        },
        error => {
          console.error("Error getting current location:", error);
        }
      );
    }
  };

  const handleApply = () => {
    onLocationChange(location, radius, coordinates || undefined);
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            role="combobox" 
            className="w-full justify-between"
          >
            <div className="flex items-center">
              <MapPin className="mr-2 h-4 w-4" />
              {location ? (
                <span className="truncate max-w-[150px]">{location}</span>
              ) : (
                <span className="text-muted-foreground">Select Location</span>
              )}
              
              {coordinates && radius && (
                <Badge variant="secondary" className="ml-2">
                  {radius} km
                </Badge>
              )}
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Enter Location</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  ref={inputRef}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Area, or Address..."
                  className="flex-1"
                />
                {isGeolocationAvailable && (
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleCurrentLocation}
                    title="Use Current Location"
                  >
                    <Locate className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Search Radius</Label>
                <span className="text-sm">{radius} km</span>
              </div>
              <Slider
                value={[radius]}
                min={1}
                max={50}
                step={1}
                onValueChange={(value) => setRadius(value[0])}
              />
            </div>

            <Button 
              onClick={handleApply} 
              className="w-full bg-propitious-primary hover:bg-propitious-primary/90"
            >
              Apply Filter
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default LocationFilter; 