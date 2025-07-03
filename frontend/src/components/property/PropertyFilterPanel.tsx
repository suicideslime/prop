import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { formatCurrency } from "@/utils/paymentUtils";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PropertyFilterPanelProps {
  showFilters: boolean;
  onApplyFilters: (filters: PropertyFilterOptions) => void;
  onResetFilters: () => void;
}

export interface PropertyFilterOptions {
  priceRange: [number, number];
  bedrooms: string;
  bathrooms: string;
  acceptsInstallments: boolean;
  allowsRoomSharing: boolean;
  amenities: string[];
}

const DEFAULT_FILTERS: PropertyFilterOptions = {
  priceRange: [10000, 500000],
  bedrooms: "any",
  bathrooms: "any",
  acceptsInstallments: false,
  allowsRoomSharing: false,
  amenities: [],
};

const amenityOptions = [
  { id: "wifi", label: "Wi-Fi" },
  { id: "parking", label: "Parking" },
  { id: "ac", label: "Air Conditioning" },
  { id: "security", label: "Security" },
  { id: "furnished", label: "Furnished" },
];

const PropertyFilterPanel = ({ showFilters, onApplyFilters, onResetFilters }: PropertyFilterPanelProps) => {
  const [filters, setFilters] = useState<PropertyFilterOptions>(DEFAULT_FILTERS);

  const handlePriceRangeChange = (value: number[]) => {
    setFilters(prev => ({
      ...prev,
      priceRange: [value[0], value[1]] as [number, number],
    }));
  };

  const handleBedroomsChange = (value: string) => {
    setFilters(prev => ({
      ...prev,
      bedrooms: value,
    }));
  };

  const handleBathroomsChange = (value: string) => {
    setFilters(prev => ({
      ...prev,
      bathrooms: value,
    }));
  };

  const handleInstallmentsChange = (checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      acceptsInstallments: checked,
    }));
  };

  const handleRoomSharingChange = (checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      allowsRoomSharing: checked,
    }));
  };

  const handleAmenityChange = (amenityId: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev.amenities, amenityId]
        : prev.amenities.filter(id => id !== amenityId),
    }));
  };

  const handleApplyFilters = () => {
    onApplyFilters(filters);
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    onResetFilters();
  };

  if (!showFilters) return null;

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6 animate-in fade-in slide-in-from-top duration-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Price Range Filter */}
        <div>
          <Label className="block mb-2 font-medium">Price Range</Label>
          <div className="mb-2">
            <Slider
              defaultValue={[filters.priceRange[0], filters.priceRange[1]]}
              min={1000}
              max={1000000}
              step={1000}
              value={[filters.priceRange[0], filters.priceRange[1]]}
              onValueChange={handlePriceRangeChange}
              className="mt-6"
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatCurrency(filters.priceRange[0])}</span>
            <span>{formatCurrency(filters.priceRange[1])}</span>
          </div>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="bedrooms" className="block mb-2 font-medium">Bedrooms</Label>
            <Select value={filters.bedrooms} onValueChange={handleBedroomsChange}>
              <SelectTrigger id="bedrooms" className="w-full">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="bathrooms" className="block mb-2 font-medium">Bathrooms</Label>
            <Select value={filters.bathrooms} onValueChange={handleBathroomsChange}>
              <SelectTrigger id="bathrooms" className="w-full">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Payment Options */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch 
              id="installments" 
              checked={filters.acceptsInstallments} 
              onCheckedChange={handleInstallmentsChange}
            />
            <Label htmlFor="installments">Accepts Installments</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch 
              id="room-sharing" 
              checked={filters.allowsRoomSharing} 
              onCheckedChange={handleRoomSharingChange}
            />
            <Label htmlFor="room-sharing">Allows Room Sharing</Label>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div className="mt-6">
        <Label className="block mb-3 font-medium">Amenities</Label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {amenityOptions.map(amenity => (
            <div key={amenity.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`amenity-${amenity.id}`} 
                checked={filters.amenities.includes(amenity.id)}
                onCheckedChange={(checked) => 
                  handleAmenityChange(amenity.id, checked as boolean)
                }
              />
              <Label htmlFor={`amenity-${amenity.id}`}>{amenity.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end space-x-2 mt-6">
        <Button variant="outline" onClick={handleResetFilters}>
          Reset All
        </Button>
        <Button 
          className="bg-propitious-primary hover:bg-propitious-primary/90" 
          onClick={handleApplyFilters}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default PropertyFilterPanel;
