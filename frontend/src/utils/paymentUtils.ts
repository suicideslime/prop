
// Constants for fees
export const SERVICE_FEE_PERCENTAGE = 0.02; // 2%
export const LISTING_FEE = 2000; // ₦2,000 for listing a property

export const calculateServiceFee = (propertyPrice: number): number => {
  return propertyPrice * SERVICE_FEE_PERCENTAGE;
};

export const formatCurrency = (amount: number): string => {
  return `₦${amount.toLocaleString()}`;
};

// Helper to calculate total amount including service fee
export const calculateTotalAmount = (propertyPrice: number): number => {
  return propertyPrice + calculateServiceFee(propertyPrice);
};
