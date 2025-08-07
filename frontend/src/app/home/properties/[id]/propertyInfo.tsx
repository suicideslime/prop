import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Bed,
  Bath,
  Wifi,
  Car,
  Home,
  Ruler,
  DollarSign,
} from "lucide-react";

const iconMap: Record<string, JSX.Element> = {
  wifi: <Wifi className="w-4 h-4 mr-1" />,
  parking: <Car className="w-4 h-4 mr-1" />,
  kitchen: <Home className="w-4 h-4 mr-1" />,
  bed: <Bed className="w-4 h-4 mr-1" />,
  bath: <Bath className="w-4 h-4 mr-1" />,
  space: <Ruler className="w-4 h-4 mr-1" />,
};

const PropertyInfoCard = ({ property }: { property: any }) => {
  if (!property) return null;

  return (
    <Card className="p-6 shadow-xl border border-gray-200 rounded-2xl bg-white">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {property.title}
      </h2>

      {/* Location */}
      {property.location && (
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1 text-muted-foreground" />
          <span>{property.location}</span>
        </div>
      )}

      {/* Description */}
      <p className="text-muted-foreground text-base mb-5 leading-relaxed">
        {property.description || "No description provided."}
      </p>

      {/* Pricing */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xl font-semibold text-green-600">
          {property.price_per_night
            ? `₦${property.price_per_night.toLocaleString()} / night`
            : "Price not set"}
        </div>
      </div>

      <hr className="my-4" />

      {/* Amenities */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">Amenities</h3>
        {property.amenities && property.amenities.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((amenity: string, index: number) => (
              <Badge
                key={index}
                className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full capitalize"
              >
                {iconMap[amenity.toLowerCase()] || null}
                {amenity}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No amenities listed.</p>
        )}
      </div>
    </Card>
  );
};

export default PropertyInfoCard;
