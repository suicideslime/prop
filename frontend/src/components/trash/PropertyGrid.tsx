// import { useState, useMemo } from "react";
// import PropertyCard, { PropertyData } from "./PropertyCard";
// import PropertyCategories from "./property/PropertyCategories";
// import PropertyFilters from "./property/PropertyFilters";
// import PropertyFilterPanel, { PropertyFilterOptions } from "./property/PropertyFilterPanel";
// import PropertyMapView from "./property/PropertyMapView";
// import PropertyMapToggle from "./property/PropertyMapToggle";
// import PropertySort, { SortOption } from "./property/PropertySort";

// interface PropertyGridProps {
//   properties: PropertyData[];
//   isAuthenticated?: boolean;
//   loading?: boolean;
//   emptyMessage?: string;
// }

// const PropertyGrid = ({ 
//   properties, 
//   isAuthenticated = false,
//   loading = false,
//   emptyMessage = "No properties found" 
// }: PropertyGridProps) => {
//   const [activeTab, setActiveTab] = useState("all");
//   const [showFilters, setShowFilters] = useState(false);
//   const [showMap, setShowMap] = useState(false);
//   const [sortBy, setSortBy] = useState<SortOption>("newest");
//   const [filterValues, setFilterValues] = useState<PropertyFilterOptions>({
//     priceRange: [10000, 500000],
//     bedrooms: "any",
//     bathrooms: "any",
//     acceptsInstallments: false,
//     allowsRoomSharing: false,
//     amenities: []
//   });
  
//   const applyFilters = (filters: PropertyFilterOptions) => {
//     setFilterValues(filters);
//     setShowFilters(false);
//   };
  
//   const resetFilters = () => {
//     setFilterValues({
//       priceRange: [10000, 500000],
//       bedrooms: "any",
//       bathrooms: "any",
//       acceptsInstallments: false,
//       allowsRoomSharing: false,
//       amenities: []
//     });
//   };

//   const activeFilterLabels = useMemo(() => {
//     const labels: string[] = [];
    
//     if (filterValues.bedrooms !== "any") {
//       labels.push(`${filterValues.bedrooms} Bedroom${filterValues.bedrooms !== "1" ? "s" : ""}`);
//     }
    
//     if (filterValues.bathrooms !== "any") {
//       labels.push(`${filterValues.bathrooms} Bathroom${filterValues.bathrooms !== "1" ? "s" : ""}`);
//     }
    
//     if (filterValues.acceptsInstallments) {
//       labels.push("Accepts Installments");
//     }
    
//     if (filterValues.allowsRoomSharing) {
//       labels.push("Allows Room Sharing");
//     }
    
//     if (filterValues.amenities && filterValues.amenities.length > 0) {
//       labels.push(`${filterValues.amenities.length} Amenities`);
//     }
    
//     if (filterValues.priceRange[0] > 10000 || filterValues.priceRange[1] < 500000) {
//       labels.push(`Price Range: ₦${filterValues.priceRange[0].toLocaleString()} - ₦${filterValues.priceRange[1].toLocaleString()}`);
//     }
    
//     return labels;
//   }, [filterValues]);
  
//   // Calculate active filter count
//   const activeFilterCount = activeFilterLabels.length;
  
//   // Apply filtering
//   const filteredProperties = useMemo(() => {
//     return properties.filter(property => {
//       // Base filter by property type tab
//       if (activeTab !== "all" && property.propertyType !== activeTab) {
//         return false;
//       }
      
//       // Price filter
//       if (
//         property.price < filterValues.priceRange[0] || 
//         property.price > filterValues.priceRange[1]
//       ) {
//         return false;
//       }
      
//       // Bedrooms filter
//       if (filterValues.bedrooms !== "any") {
//         const requiredBeds = parseInt(filterValues.bedrooms);
//         if (property.beds < requiredBeds) {
//           return false;
//         }
//         if (filterValues.bedrooms === "4" && property.beds < 4) {
//           return false;
//         }
//       }
      
//       // Bathrooms filter
//       if (filterValues.bathrooms !== "any") {
//         const requiredBaths = parseInt(filterValues.bathrooms);
//         if (property.baths < requiredBaths) {
//           return false;
//         }
//         if (filterValues.bathrooms === "4" && property.baths < 4) {
//           return false;
//         }
//       }
      
//       // Installments filter
//       if (
//         filterValues.acceptsInstallments && 
//         !property.accepts_installments
//       ) {
//         return false;
//       }
      
//       // Room sharing filter
//       if (
//         filterValues.allowsRoomSharing && 
//         !property.allows_room_sharing
//       ) {
//         return false;
//       }
      
//       // Amenities filter
//       if (filterValues.amenities && filterValues.amenities.length > 0) {
//         const propertyAmenities = property.amenities || [];
//         for (const amenity of filterValues.amenities) {
//           if (!propertyAmenities.includes(amenity)) {
//             return false;
//           }
//         }
//       }
      
//       return true;
//     });
//   }, [properties, activeTab, filterValues]);

//   // Apply sorting
//   const sortedProperties = useMemo(() => {
//     const sorted = [...filteredProperties];
    
//     switch (sortBy) {
//       case "price-low":
//         return sorted.sort((a, b) => a.price - b.price);
//       case "price-high":
//         return sorted.sort((a, b) => b.price - a.price);
//       case "rating":
//         return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
//       case "popularity":
//         return sorted.sort((a, b) => {
//           const reviewsA = b.totalReviews || 0;
//           const reviewsB = a.totalReviews || 0;
//           return reviewsA - reviewsB;
//         });
//       case "newest":
//       default:
//         // Use creation date or id if date not available
//         return sorted.sort((a, b) => {
//           if (a.listed_date && b.listed_date) {
//             return new Date(b.listed_date).getTime() - new Date(a.listed_date).getTime();
//           }
//           return a.id > b.id ? -1 : 1; // Default to id comparison if no dates
//         });
//     }
//   }, [filteredProperties, sortBy]);

//   return (
//     <div className="container mx-auto px-4 py-6">
//       {/* Category Filter and Control Panel */}
//       <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
//         <div className="flex flex-wrap items-center gap-4">
//           <PropertyCategories 
//             activeTab={activeTab}
//             onTabChange={setActiveTab}
//           />
//         </div>
        
//         <div className="flex items-center gap-2">
//           <PropertyMapToggle
//             showMap={showMap}
//             onToggleView={() => setShowMap(!showMap)}
//           />
          
//           <PropertySort 
//             sortBy={sortBy}
//             onSortChange={setSortBy}
//           />
          
//           <PropertyFilters 
//             showFilters={showFilters}
//             onToggleFilters={() => setShowFilters(!showFilters)}
//             activeFilterCount={activeFilterCount}
//             activeFilterLabels={activeFilterLabels}
//           />
//         </div>
//       </div>
      
//       {/* Filter Panel */}
//       <PropertyFilterPanel 
//         showFilters={showFilters} 
//         onApplyFilters={applyFilters}
//         onResetFilters={resetFilters}
//       />
      
//       {/* Property Display - Grid or Map View */}
//       {showMap ? (
//         <PropertyMapView 
//           properties={sortedProperties} 
//           isAuthenticated={isAuthenticated}
//         />
//       ) : (
//         <div>
//           {/* Results count and sort */}
//           <div className="mb-4 flex justify-between items-center">
//             <p className="text-gray-600">
//               {sortedProperties.length} propert{sortedProperties.length === 1 ? 'y' : 'ies'} found
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {sortedProperties.map(property => (
//               <PropertyCard 
//                 key={property.id} 
//                 property={property} 
//                 isAuthenticated={isAuthenticated}
//               />
//             ))}
            
//             {sortedProperties.length === 0 && (
//               <div className="col-span-full text-center py-12">
//                 <h3 className="text-lg font-medium text-gray-600">No properties found</h3>
//                 <p className="text-gray-500 mt-2">Try adjusting your filters or search criteria</p>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PropertyGrid;
