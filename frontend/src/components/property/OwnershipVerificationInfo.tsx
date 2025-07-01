
// This is a stub file to declare the interface - since the original is in read-only files
import React from 'react';
import { PropertyVerificationStatus } from '@/utils/propertyUtils';

export interface OwnershipVerificationInfoProps {
  verificationStatus: PropertyVerificationStatus | string;
  isOwner: boolean;
  documentCount?: number;
}

// Since the component is read-only, we're only declaring the interface
const OwnershipVerificationInfo: React.FC<OwnershipVerificationInfoProps> = () => {
  return null;
};

export default OwnershipVerificationInfo;
