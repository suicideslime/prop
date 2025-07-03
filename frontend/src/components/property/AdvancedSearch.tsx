
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Home, 
  Bath, 
  BedDouble, 
  Square, 
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import LocationFilter from './LocationFilter';

interface AdvancedSearchProps {
  className?: string;
  onSearch?: (searchParams: SearchParams) => void;
  initialValues?: Partial<SearchParams>;
}

export interface SearchParams {
  location?: string;
  coordinates?: { lat: number; lng: number };
  radius?: number;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: string;
  acceptsInstallments?: boolean;
  allowsRoomSharing?: boolean;
  minSize?: number;
  maxSize?: number;
  keyword?: string;
}

const AdvancedSearch: React.FC<AdvancedSearchProps> = ({
  className = '',
  onSearch,
  initialValues = {}
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState<SearchParams>({
    location: initialValues.location || '',
    coordinates: initialValues.coordinates,
    radius: initialValues.radius || 5,
    minPrice: initialValues.minPrice || 0,
    maxPrice: initialValues.maxPrice || 1000000,
    bedrooms: initialValues.bedrooms || 0,
    bathrooms: initialValues.bathrooms || 0,
    propertyType: initialValues.propertyType || '',
    acceptsInstallments: initialValues.acceptsInstallments || false,
    allowsRoomSharing: initialValues.allowsRoomSharing || false,
    minSize: initialValues.minSize || 0,
    maxSize: initialValues.maxSize || 5000,
    keyword: initialValues.keyword || '',
  });
  
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Update the active filters based on the searchParams
  React.useEffect(() => {
    const filters: string[] = [];
    
    if (searchParams.location) filters.push('Location');
    if (searchParams.minPrice !== 0 || searchParams.maxPrice !== 1000000) filters.push('Price');
    if (searchParams.bedrooms && searchParams.bedrooms > 0) filters.push('Bedrooms');
    if (searchParams.bathrooms && searchParams.bathrooms > 0) filters.push('Bathrooms');
    if (searchParams.propertyType) filters.push('Property Type');
    if (searchParams.acceptsInstallments) filters.push('Installments');
    if (searchParams.allowsRoomSharing) filters.push('Room Sharing');
    if (searchParams.minSize !== 0 || searchParams.maxSize !== 5000) filters.push('Size');
    
    setActiveFilters(filters);
  }, [searchParams]);

  // Handle location filter change
  const handleLocationChange = (
    location: string, 
    radius?: number, 
    coordinates?: { lat: number; lng: number }
  ) => {
    setSearchParams(prev => ({
      ...prev,
      location,
      radius: radius || prev.radius,
      coordinates
    }));
  };

  // Handle basic inputs change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle switch changes
  const handleSwitchChange = (name: string, checked: boolean) => {
    setSearchParams(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  // Handle select changes
  const handleSelectChange = (name: string, value: string) => {
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle slider changes
  const handlePriceChange = (value: number[]) => {
    setSearchParams(prev => ({
      ...prev,
      minPrice: value[0],
      maxPrice: value[1]
    }));
  };

  const handleSizeChange = (value: number[]) => {
    setSearchParams(prev => ({
      ...prev,
      minSize: value[0],
      maxSize: value[1]
    }));
  };

  // Handle search submission
  const handleSubmitSearch = () => {
    if (onSearch) {
      onSearch(searchParams);
    } else {
      // Build query string for URL
      const queryParams = new URLSearchParams();
      
      if (searchParams.location) queryParams.set('location', searchParams.location);
      if (searchParams.coordinates) {
        queryParams.set('lat', searchParams.coordinates.lat.toString());
        queryParams.set('lng', searchParams.coordinates.lng.toString());
      }
      if (searchParams.radius) queryParams.set('radius', searchParams.radius.toString());
      if (searchParams.minPrice) queryParams.set('minPrice', searchParams.minPrice.toString());
      if (searchParams.maxPrice) queryParams.set('maxPrice', searchParams.maxPrice.toString());
      if (searchParams.bedrooms) queryParams.set('bedrooms', searchParams.bedrooms.toString());
      if (searchParams.bathrooms) queryParams.set('bathrooms', searchParams.bathrooms.toString());
      if (searchParams.propertyType) queryParams.set('type', searchParams.propertyType);
      if (searchParams.acceptsInstallments) queryParams.set('installments', 'true');
      if (searchParams.allowsRoomSharing) queryParams.set('roomSharing', 'true');
      if (searchParams.minSize) queryParams.set('minSize', searchParams.minSize.toString());
      if (searchParams.maxSize) queryParams.set('maxSize', searchParams.maxSize.toString());
      if (searchParams.keyword) queryParams.set('keyword', searchParams.keyword);
      
      navigate(`/properties?${queryParams.toString()}`);
    }
  };
  
  // Reset all filters
  const resetFilters = () => {
    setSearchParams({
      location: '',
      coordinates: undefined,
      radius: 5,
      minPrice: 0,
      maxPrice: 1000000,
      bedrooms: 0,
      bathrooms: 0,
      propertyType: '',
      acceptsInstallments: false,
      allowsRoomSharing: false,
      minSize: 0,
      maxSize: 5000,
      keyword: '',
    });
  };

  // Format price for display
  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  // Format size for display
  const formatSize = (size: number) => {
    return `${size} sqm`;
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="relative flex flex-col gap-4">
        {/* Main search bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-grow">
            <Input
              name="keyword"
              value={searchParams.keyword || ''}
              onChange={handleInputChange}
              placeholder="Search properties, locations, etc."
              className="pl-9 pr-4 py-2 rounded-md"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilters.length > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFilters.length}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Search Filters</SheetTitle>
                <SheetDescription>
                  Refine your property search with these filters
                </SheetDescription>
              </SheetHeader>
              
              <div className="py-6 space-y-6">
                {/* Location filter */}
                <div className="space-y-2">
                  <Label className="text-base">Location</Label>
                  <LocationFilter 
                    onLocationChange={handleLocationChange}
                    initialLocation={searchParams.location}
                    initialRadius={searchParams.radius}
                  />
                </div>
                
                <Separator />
                
                {/* Price range */}
                <div className="space-y-4">
                  <Label className="text-base">Price Range</Label>
                  <div className="px-2">
                    <Slider
                      value={[searchParams.minPrice || 0, searchParams.maxPrice || 1000000]}
                      min={0}
                      max={1000000}
                      step={5000}
                      onValueChange={handlePriceChange}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      {formatPrice(searchParams.minPrice || 0)}
                    </span>
                    <span className="text-sm font-medium">
                      {formatPrice(searchParams.maxPrice || 1000000)}
                    </span>
                  </div>
                </div>
                
                <Separator />
                
                {/* Property features */}
                <div className="space-y-4">
                  <Label className="text-base">Property Features</Label>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bedrooms">Bedrooms</Label>
                      <Select
                        value={searchParams.bedrooms?.toString() || "0"}
                        onValueChange={(value) => 
                          handleSelectChange("bedrooms", value)
                        }
                      >
                        <SelectTrigger id="bedrooms">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Any</SelectItem>
                          <SelectItem value="1">1+</SelectItem>
                          <SelectItem value="2">2+</SelectItem>
                          <SelectItem value="3">3+</SelectItem>
                          <SelectItem value="4">4+</SelectItem>
                          <SelectItem value="5">5+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Select
                        value={searchParams.bathrooms?.toString() || "0"}
                        onValueChange={(value) =>
                          handleSelectChange("bathrooms", value)
                        }
                      >
                        <SelectTrigger id="bathrooms">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Any</SelectItem>
                          <SelectItem value="1">1+</SelectItem>
                          <SelectItem value="2">2+</SelectItem>
                          <SelectItem value="3">3+</SelectItem>
                          <SelectItem value="4">4+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                {/* Property type */}
                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select
                    value={searchParams.propertyType || ""}
                    onValueChange={(value) =>
                      handleSelectChange("propertyType", value)
                    }
                  >
                    <SelectTrigger id="propertyType">
                      <SelectValue placeholder="Any type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Any type</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="condo">Condo</SelectItem>
                      <SelectItem value="townhouse">Townhouse</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Separator />
                
                {/* Size range */}
                <div className="space-y-4">
                  <Label className="text-base">Property Size (sqm)</Label>
                  <div className="px-2">
                    <Slider
                      value={[searchParams.minSize || 0, searchParams.maxSize || 5000]}
                      min={0}
                      max={5000}
                      step={50}
                      onValueChange={handleSizeChange}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      {formatSize(searchParams.minSize || 0)}
                    </span>
                    <span className="text-sm font-medium">
                      {formatSize(searchParams.maxSize || 5000)}
                    </span>
                  </div>
                </div>
                
                <Separator />
                
                {/* Additional options */}
                <div className="space-y-4">
                  <Label className="text-base">Additional Options</Label>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="acceptsInstallments" className="flex items-center gap-2 cursor-pointer">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        Accepts Installments
                      </Label>
                      <Switch
                        id="acceptsInstallments"
                        checked={searchParams.acceptsInstallments || false}
                        onCheckedChange={(checked) =>
                          handleSwitchChange("acceptsInstallments", checked)
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="allowsRoomSharing" className="flex items-center gap-2 cursor-pointer">
                        <BedDouble className="h-4 w-4 text-muted-foreground" />
                        Allows Room Sharing
                      </Label>
                      <Switch
                        id="allowsRoomSharing"
                        checked={searchParams.allowsRoomSharing || false}
                        onCheckedChange={(checked) =>
                          handleSwitchChange("allowsRoomSharing", checked)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <SheetFooter className="gap-4 sm:gap-0">
                <Button
                  variant="outline"
                  onClick={resetFilters}
                >
                  Reset Filters
                </Button>
                
                <SheetClose asChild>
                  <Button onClick={handleSubmitSearch}>
                    Apply Filters
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Button onClick={handleSubmitSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
        
        {/* Active filters display */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {activeFilters.map((filter) => (
              <Badge key={filter} variant="secondary">
                {filter}
              </Badge>
            ))}
            {activeFilters.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={resetFilters}
              >
                Clear All
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedSearch;
