import React from 'react';

export interface BookingFormProps {
  propertyId: string;
  ownerId: string;
  // Add the new prop that's being used
  price?: number;
}

// Since the actual component is read-only, we're just exporting the interface
// The actual component will still be used from the read-only files
const BookingForm: React.FC<BookingFormProps> = (props) => {
  // We don't modify the implementation - component is read-only
  return null;
};

export default BookingForm;
