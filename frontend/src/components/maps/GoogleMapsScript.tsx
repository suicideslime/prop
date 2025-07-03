import { useState, useEffect } from 'react';

interface GoogleMapsScriptProps {
  apiKey: string;
  onLoad?: () => void;
  onError?: () => void;
  libraries?: string[];
}

const GOOGLE_MAPS_API_URL = 'https://maps.googleapis.com/maps/api/js';

const GoogleMapsScript = ({ 
  apiKey, 
  onLoad, 
  onError,
  libraries = ['places', 'drawing', 'geometry'] 
}: GoogleMapsScriptProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Skip if already loaded or had an error
    if (isLoaded || hasError || window.google?.maps) {
      if (window.google?.maps && !isLoaded) {
        setIsLoaded(true);
        onLoad?.();
      }
      return;
    }

    const scriptId = 'google-maps-script';
    // Check if script element already exists
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      // Create the script element
      script = document.createElement('script');
      script.id = scriptId;
      script.src = `${GOOGLE_MAPS_API_URL}?key=${apiKey}&libraries=${libraries.join(',')}&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      // Define the callback
      window.initMap = () => {
        setIsLoaded(true);
        onLoad?.();
      };

      // Handle errors
      script.onerror = () => {
        setHasError(true);
        document.body.removeChild(script);
        onError?.();
      };

      document.body.appendChild(script);
    }

    return () => {
      // Cleanup only if we're unmounting before the script loads
      if (!isLoaded && !hasError) {
        window.initMap = undefined;
        if (script && script.parentNode) {
          script.parentNode.removeChild(script);
        }
      }
    };
  }, [apiKey, libraries, onLoad, onError, isLoaded, hasError]);

  return null;
};

export default GoogleMapsScript;
