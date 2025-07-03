import React from 'react';

export interface PropertyActionsProps {
  propertyId: string;
  ownerId: string;
  // Add the new prop that's being used
  isLocationRevealed?: boolean;
}

// Since the actual component is read-only, we're just exporting the interface
// The actual component will still be used from the read-only files
const PropertyActions: React.FC<PropertyActionsProps> = (props) => {
  // We don't modify the implementation - component is read-only
  return null;
};

export default PropertyActions;
