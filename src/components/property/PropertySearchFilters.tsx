
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import PropertyFilterPanel from "./PropertyFilterPanel";
import PropertyFilters from "./PropertyFilters";
import PropertyMapToggle from "./PropertyMapToggle";
import PriceFilterPanel from "./PriceFilterPanel";

interface PropertySearchFiltersProps {
  onSearch: (filters: any) => void;
  className?: string;
  onViewChange?: (showMap: boolean) => void;
  showMap?: boolean;
}

const PropertySearchFilters = ({ 
  onSearch, 
  className = "", 
  onViewChange, 
  showMap = false 
}: PropertySearchFiltersProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [propertyType, setPropertyType] = useState("any");
  const [bedrooms, setBedrooms] = useState("any");
  const [bathrooms, setBathrooms] = useState("any");
  const [showFilters, setShowFilters] = useState(false);
  const [showPriceFilter, setShowPriceFilter] = useState(false);
  const [acceptsInstallments, setAcceptsInstallments] = useState(false);
  const [allowsRoomSharing, setAllowsRoomSharing] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      searchQuery,
      location,
      priceRange,
      propertyType,
      bedrooms,
      bathrooms,
      acceptsInstallments,
      allowsRoomSharing
    });
  };

  const handleReset = () => {
    setSearchQuery("");
    setLocation("");
    setPriceRange([0, 1000000]);
    setPropertyType("any");
    setBedrooms("any");
    setBathrooms("any");
    setAcceptsInstallments(false);
    setAllowsRoomSharing(false);
  };

  const handleApplyPriceFilter = (newPriceRange: [number, number]) => {
    setPriceRange(newPriceRange);
    setShowPriceFilter(false);
    
    // Optionally trigger search automatically
    onSearch({
      searchQuery,
      location,
      priceRange: newPriceRange,
      propertyType,
      bedrooms,
      bathrooms,
      acceptsInstallments,
      allowsRoomSharing
    });
  };

  // Calculate active filter labels for tooltip
  const activeFilterLabels = [];
  
  if (bedrooms !== "any") {
    activeFilterLabels.push(`${bedrooms} Bedroom${bedrooms !== "1" ? "s" : ""}`);
  }
  
  if (bathrooms !== "any") {
    activeFilterLabels.push(`${bathrooms} Bathroom${bathrooms !== "1" ? "s" : ""}`);
  }
  
  if (acceptsInstallments) {
    activeFilterLabels.push("Accepts Installments");
  }
  
  if (allowsRoomSharing) {
    activeFilterLabels.push("Allows Room Sharing");
  }
  
  if (priceRange[0] > 0 || priceRange[1] < 1000000) {
    activeFilterLabels.push(`Price: ₦${priceRange[0].toLocaleString()} - ₦${priceRange[1].toLocaleString()}`);
  }

  return (
    <div className={`${className} space-y-4`}>
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Find Your Perfect Property</h2>
        <div className="flex items-center space-x-3 relative">
          {onViewChange && (
            <PropertyMapToggle 
              showMap={showMap} 
              onToggleView={() => onViewChange(!showMap)} 
            />
          )}
          <PropertyFilters 
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            onTogglePriceFilter={setShowPriceFilter}
            showPriceFilter={showPriceFilter}
            activeFilterCount={activeFilterLabels.length}
            activeFilterLabels={activeFilterLabels}
          />
          <PriceFilterPanel 
            show={showPriceFilter}
            initialPriceRange={priceRange}
            onApplyPriceFilter={handleApplyPriceFilter}
          />
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="col-span-1">
            <Label htmlFor="search-query">What are you looking for?</Label>
            <Input
              id="search-query"
              placeholder="e.g., apartment, house, land..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mt-1"
            />
          </div>
          
          <div className="col-span-1">
            <Label htmlFor="location">Where?</Label>
            <Input
              id="location"
              placeholder="City, Area, or Neighborhood..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1"
            />
          </div>
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex items-end">
            <Button type="submit" className="w-full bg-propitious-primary hover:bg-propitious-primary/90">
              Search Properties
            </Button>
          </div>
        </div>
        
        {/* Advanced Filters Panel */}
        <PropertyFilterPanel 
          showFilters={showFilters} 
          onApplyFilters={(filters) => onSearch({ ...filters, searchQuery, location })}
          onResetFilters={handleReset}
        />
      </form>
    </div>
  );
};

export default PropertySearchFilters;
