export const calculateTotalPrice = (pricePerNight: number, checkIn: Date, checkOut: Date): number => {
  const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  return pricePerNight * nights;
};

export const calculateServiceFee = (totalPrice: number): number => {
  // Example: 10% service fee
  return totalPrice * 0.10;
};

export const calculateTotalWithFees = (totalPrice: number): number => {
  const serviceFee = calculateServiceFee(totalPrice);
  return totalPrice + serviceFee;
}; 