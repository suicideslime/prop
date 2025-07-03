
import { calculateServiceFee, calculateTotalAmount } from "@/services/paymentService";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { formatCurrency } from "@/utils/paymentUtils";

interface PropertyPriceProps {
  price: number;
}

const PropertyPrice = ({ price }: PropertyPriceProps) => {
  const { subscription } = useSubscription();
  const serviceFee = calculateServiceFee(price);
  const totalPrice = calculateTotalAmount(price);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="font-bold text-lg">₦{price.toLocaleString()}</p>
      </div>
      <div className="text-sm text-gray-500">
        <p className="flex justify-between">
          <span>Service fee (2%)</span>
          <span>₦{serviceFee.toLocaleString()}</span>
        </p>
        <p className="flex justify-between mt-1 font-semibold">
          <span>Total</span>
          <span>₦{totalPrice.toLocaleString()}</span>
        </p>
      </div>
    </div>
  );
};

export default PropertyPrice;
