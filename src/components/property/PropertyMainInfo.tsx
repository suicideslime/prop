
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { formatCurrency } from "@/utils/paymentUtils";

interface PropertyMainInfoProps {
  title?: string;
  price: number;
  location?: string;
  propertyType?: string;
  serviceFee?: number;
  isLocationHidden?: boolean;
  hasAccessToLocation?: boolean;
  // Add missing props that were being used
  beds?: number;
  baths?: number;
  size?: string | number;
  acceptsInstallments?: boolean;
  allowsRoomSharing?: boolean;
}

const PropertyMainInfo = ({
  title,
  price,
  location,
  propertyType,
  serviceFee = Math.round(price * 0.02), // Default service fee calculation
  isLocationHidden,
  hasAccessToLocation,
  beds,
  baths,
  size,
  acceptsInstallments,
  allowsRoomSharing
}: PropertyMainInfoProps) => {
  return (
    <div className="flex justify-between items-start">
      <div>
        {propertyType === "premium" && (
          <Badge className="mb-2 bg-propitious-secondary">Premium</Badge>
        )}
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>
        <p className="text-gray-600 flex items-center">
          <MapPin className="h-4 w-4 mr-1 text-propitious-primary" />
          {location}
        </p>
      </div>
      
      <div className="text-right">
        <p className="text-3xl font-bold text-propitious-primary">
          {formatCurrency(price)}
        </p>
        <p className="text-gray-500 text-sm">per month</p>
        <p className="text-xs text-gray-500 mt-1">
          +{formatCurrency(serviceFee)} service fee
        </p>
      </div>
    </div>
  );
};

export default PropertyMainInfo;
