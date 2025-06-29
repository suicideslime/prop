
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface PropertyFiltersProps {
  showFilters: boolean;
  onToggleFilters: () => void;
  activeFilterCount?: number;
  activeFilterLabels?: string[];
  showPriceFilter?: boolean;
  onTogglePriceFilter?: (value: boolean) => void;
}

const PropertyFilters = ({ 
  showFilters, 
  onToggleFilters,
  activeFilterCount = 0,
  activeFilterLabels = [],
  showPriceFilter = false,
  onTogglePriceFilter
}: PropertyFiltersProps) => {
  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={onToggleFilters}
            className={showFilters ? "bg-propitious-primary" : ""}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-2 bg-white text-black">{activeFilterCount}</Badge>
            )}
          </Button>
        </TooltipTrigger>
        {activeFilterCount > 0 && (
          <TooltipContent side="bottom">
            <p className="font-medium mb-1">Active filters:</p>
            <ul className="text-sm">
              {activeFilterLabels.map((label) => (
                <li key={label}>• {label}</li>
              ))}
            </ul>
          </TooltipContent>
        )}
      </Tooltip>
      
      <Button 
        variant="outline" 
        size="icon"
        onClick={() => onTogglePriceFilter && onTogglePriceFilter(!showPriceFilter)}
        className={showPriceFilter ? "bg-gray-100" : ""}
      >
        <SlidersHorizontal className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default PropertyFilters;
