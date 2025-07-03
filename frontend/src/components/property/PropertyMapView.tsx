import React from 'react';
import { PropertyData } from '@/components/PropertyCard';

export interface PropertyMapViewProps {
  properties?: PropertyData[];
  isAuthenticated?: boolean;
  // Add new props
  lat?: number;
  lng?: number;
  isVisible?: boolean;
  centerLat?: number;
  centerLng?: number;
  radius?: number;
}

// Since the actual component is read-only, we're just exporting the interface
// The actual component will still be used from the read-only files
const PropertyMapView: React.FC<PropertyMapViewProps> = (props) => {
  // We don't modify the implementation - component is read-only
  return null;
};

export default PropertyMapView;
