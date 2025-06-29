'use client';

import { useEffect, useRef } from 'react';
import { Location } from '@/types/property';

interface PropertyMapProps {
  location: Location;
  className?: string;
}

export function PropertyMap({ location, className = '' }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const initMap = async () => {
      const { Map, Marker } = await google.maps.importLibrary("maps") as google.maps.MapsLibrary;
      
      const position = {
        lat: location.coordinates.lat,
        lng: location.coordinates.lng,
      };

      // Initialize map
      const map = new Map(mapRef.current, {
        center: position,
        zoom: 15,
        mapId: 'property-map',
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      // Add marker
      const marker = new Marker({
        position,
        map,
        title: location.address,
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;
    };

    initMap();

    return () => {
      if (markerRef.current) {
        markerRef.current.setMap(null);
      }
      if (mapInstanceRef.current) {
        mapInstanceRef.current = null;
      }
    };
  }, [location]);

  return (
    <div 
      ref={mapRef} 
      className={`w-full h-full rounded-lg overflow-hidden ${className}`}
    />
  );
} 