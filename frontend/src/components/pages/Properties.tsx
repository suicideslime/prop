import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import PropertyGrid from "@/components/PropertyGrid";
import PropertyFilters from "frontend/src/components/property/PropertyFilters";
import PropertySort from "frontend/src/components/property/PropertySort";
import PropertyMapToggle from "frontend/src/components/property/PropertyMapToggle";
import PropertyMapView from "frontend/src/components/property/PropertyMapView";
import AdvancedSearch, { SearchParams } from "frontend/src/components/property/AdvancedSearch";
import { PropertyData } from "@/components/PropertyCard";
import { formatPropertyData } from "@/utils/propertyUtils";
import { AlertCircle, MapPin } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type SortOption = "newest" | "price_asc" | "price_desc";

// Define a simple coordinates type to avoid recursive type issues
interface Coordinates {
  lat: number;
  lng: number;
}

// Update interface to use the simpler coordinates type
interface SearchFilters {
  location?: string;
  coordinates?: Coordinates;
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

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState<PropertyData[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<PropertyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [showMap, setShowMap] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({});

  // Initialize search filters from URL params
  useEffect(() => {
    const filters: SearchFilters = {};

    if (searchParams.has("location")) filters.location = searchParams.get("location") || undefined;
    if (searchParams.has("lat") && searchParams.has("lng")) {
      filters.coordinates = {
        lat: parseFloat(searchParams.get("lat") || "0"),
        lng: parseFloat(searchParams.get("lng") || "0"),
      };
    }
    if (searchParams.has("radius")) filters.radius = parseInt(searchParams.get("radius") || "5");
    if (searchParams.has("minPrice")) filters.minPrice = parseInt(searchParams.get("minPrice") || "0");
    if (searchParams.has("maxPrice")) filters.maxPrice = parseInt(searchParams.get("maxPrice") || "1000000");
    if (searchParams.has("bedrooms")) filters.bedrooms = parseInt(searchParams.get("bedrooms") || "0");
    if (searchParams.has("bathrooms")) filters.bathrooms = parseInt(searchParams.get("bathrooms") || "0");
    if (searchParams.has("type")) filters.propertyType = searchParams.get("type") || undefined;
    if (searchParams.has("installments")) filters.acceptsInstallments = searchParams.get("installments") === "true";
    if (searchParams.has("roomSharing")) filters.allowsRoomSharing = searchParams.get("roomSharing") === "true";
    if (searchParams.has("minSize")) filters.minSize = parseInt(searchParams.get("minSize") || "0");
    if (searchParams.has("maxSize")) filters.maxSize = parseInt(searchParams.get("maxSize") || "5000");
    if (searchParams.has("keyword")) filters.keyword = searchParams.get("keyword") || undefined;

    setSearchFilters(filters);

    // If we have coordinates and radius, show map by default
    if (filters.coordinates && filters.radius) {
      setShowMap(true);
    }
  }, [searchParams]);

  // Fetch properties with a completely rewritten approach
  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // TODO: Update this endpoint to match your Express backend
        const response = await fetch("/api/properties?status=approved&listed=true");
        if (!response.ok) throw new Error("Failed to fetch properties");
        const data = await response.json();
        const formattedProperties = data.map((property: any) => formatPropertyData(property));
        setProperties(formattedProperties);
      } catch (err) {
        console.error("Error fetching properties:", err);
        setError("Failed to load properties. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProperties();
  }, [searchFilters]);

  // Apply client-side filtering and sorting
  useEffect(() => {
    let filtered = [...properties];

    // Apply client-side filtering
    if (searchFilters.keyword) {
      const keyword = searchFilters.keyword.toLowerCase();
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(keyword) || 
        property.description.toLowerCase().includes(keyword)
      );
    }
    
    if (searchFilters.minPrice !== undefined) {
      filtered = filtered.filter(property => property.price >= searchFilters.minPrice!);
    }
    
    if (searchFilters.maxPrice !== undefined) {
      filtered = filtered.filter(property => property.price <= searchFilters.maxPrice!);
    }
    
    if (searchFilters.bedrooms && searchFilters.bedrooms > 0) {
      filtered = filtered.filter(property => property.beds >= searchFilters.bedrooms!);
    }
    
    if (searchFilters.bathrooms && searchFilters.bathrooms > 0) {
      filtered = filtered.filter(property => property.baths >= searchFilters.bathrooms!);
    }
    
    if (searchFilters.acceptsInstallments) {
      filtered = filtered.filter(property => property.accepts_installments);
    }
    
    if (searchFilters.allowsRoomSharing) {
      filtered = filtered.filter(property => property.allows_room_sharing);
    }

    // Apply location-based filtering if coordinates and radius are provided
    if (
      searchFilters.coordinates &&
      searchFilters.radius &&
      searchFilters.radius > 0
    ) {
      filtered = filtered.filter((property) => {
        if (!property.lat || !property.lng) return false;
        
        const coords = searchFilters.coordinates;
        if (!coords) return true;
        
        // Calculate distance using the Haversine formula
        const R = 6371; // Earth's radius in km
        const dLat = (property.lat - coords.lat) * (Math.PI / 180);
        const dLng = (property.lng - coords.lng) * (Math.PI / 180);
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(coords.lat * (Math.PI / 180)) *
            Math.cos(property.lat * (Math.PI / 180)) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;
        
        return distance <= searchFilters.radius!;
      });
    }

    // Handle size filtering
    if (searchFilters.minSize !== undefined && searchFilters.minSize > 0) {
      filtered = filtered.filter((property) => {
        const size = typeof property.size === 'number' 
          ? property.size 
          : typeof property.size === 'string' 
            ? parseInt(property.size) || 0 
            : 0;
        return size >= (searchFilters.minSize || 0);
      });
    }

    if (searchFilters.maxSize !== undefined) {
      filtered = filtered.filter((property) => {
        const size = typeof property.size === 'number' 
          ? property.size 
          : typeof property.size === 'string' 
            ? parseInt(property.size) || 0 
            : 0;
        return size <= (searchFilters.maxSize || 5000);
      });
    }

    // Apply sorting
    switch (sortBy) {
      case "price_asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
      default:
        // Assuming newer properties have higher IDs or created_at dates
        // For now we'll just leave the default order from the database
        break;
    }

    setFilteredProperties(filtered);
  }, [properties, sortBy, searchFilters]);

  const handleSortChange = (value: string) => {
    setSortBy(value as SortOption);
  };

  const handleToggleMap = () => {
    setShowMap(!showMap);
  };

  // Handle search filter
  const handleSearch = (filters: SearchParams) => {
    const convertedFilters: SearchFilters = {
      ...filters,
      coordinates: filters.coordinates ? {
        lat: filters.coordinates.lat,
        lng: filters.coordinates.lng
      } : undefined
    };
    
    setSearchFilters(convertedFilters);
    
    // Update URL with search params
    const newParams = new URLSearchParams();
    
    if (filters.location) newParams.set('location', filters.location);
    if (filters.coordinates) {
      newParams.set('lat', filters.coordinates.lat.toString());
      newParams.set('lng', filters.coordinates.lng.toString());
    }
    if (filters.radius) newParams.set('radius', filters.radius.toString());
    if (filters.minPrice) newParams.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) newParams.set('maxPrice', filters.maxPrice.toString());
    if (filters.bedrooms) newParams.set('bedrooms', filters.bedrooms.toString());
    if (filters.bathrooms) newParams.set('bathrooms', filters.bathrooms.toString());
    if (filters.propertyType) newParams.set('type', filters.propertyType);
    if (filters.acceptsInstallments) newParams.set('installments', 'true');
    if (filters.allowsRoomSharing) newParams.set('roomSharing', 'true');
    if (filters.minSize) newParams.set('minSize', filters.minSize.toString());
    if (filters.maxSize) newParams.set('maxSize', filters.maxSize.toString());
    if (filters.keyword) newParams.set('keyword', filters.keyword);
    
    setSearchParams(newParams);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Helmet>
        <title>Properties | Propitious Home Finder</title>
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Find Your Perfect Home</h1>
          <p className="text-muted-foreground">
            Browse our curated selection of properties
          </p>
        </div>

        <AdvancedSearch 
          onSearch={handleSearch}
          initialValues={searchFilters as SearchParams}
        />

        {searchFilters.location && searchFilters.coordinates && (
          <Alert variant="default" className="bg-blue-50 border-blue-200">
            <MapPin className="h-4 w-4 text-blue-600" />
            <AlertTitle className="text-blue-800">Location Filter Active</AlertTitle>
            <AlertDescription className="text-blue-700">
              Showing properties within {searchFilters.radius} km of {searchFilters.location}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <PropertySort onChange={handleSortChange} value={sortBy} />
          <PropertyMapToggle 
            showMap={showMap} 
            onToggleView={handleToggleMap}
          />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {showMap && searchFilters.coordinates && (
          <div className="h-[500px] mb-6 rounded-lg overflow-hidden border">
            <PropertyMapView
              properties={filteredProperties}
              centerLat={searchFilters.coordinates.lat}
              centerLng={searchFilters.coordinates.lng}
              radius={searchFilters.radius}
            />
          </div>
        )}

        <PropertyGrid
          properties={filteredProperties}
          loading={isLoading}
          emptyMessage="No properties match your search criteria."
        />
      </div>
    </div>
  );
};

export default Properties;
