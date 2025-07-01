
import { useState } from "react";
import PropertyCard, { PropertyData } from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FeaturedPropertiesProps {
  properties: PropertyData[];
  title?: string;
  subtitle?: string;
  isAuthenticated?: boolean;
}

const FeaturedProperties = ({
  properties,
  title = "Featured Properties",
  subtitle = "Discover our handpicked premium properties across Nigeria",
  isAuthenticated = false
}: FeaturedPropertiesProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const propertiesPerPage = 4;
  const totalPages = Math.ceil(properties.length / propertiesPerPage);
  
  const displayedProperties = properties.slice(
    currentPage * propertiesPerPage,
    (currentPage + 1) * propertiesPerPage
  );
  
  const nextPage = () => {
    setCurrentPage(prev => (prev + 1) % totalPages);
  };
  
  const prevPage = () => {
    setCurrentPage(prev => (prev - 1 + totalPages) % totalPages);
  };
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevPage}
              disabled={properties.length <= propertiesPerPage}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextPage}
              disabled={properties.length <= propertiesPerPage}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProperties.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
        
        {properties.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-600">No featured properties available</h3>
            <p className="text-gray-500 mt-2">Please check back later for new listings</p>
          </div>
        )}
        
        {totalPages > 1 && (
          <div className="flex justify-center mt-8">
            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <Button
                  key={idx}
                  variant={currentPage === idx ? "default" : "outline"}
                  size="icon"
                  className={`w-8 h-8 rounded-full ${currentPage === idx ? 'bg-propitious-primary hover:bg-propitious-primary/90' : ''}`}
                  onClick={() => setCurrentPage(idx)}
                >
                  {idx + 1}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;
