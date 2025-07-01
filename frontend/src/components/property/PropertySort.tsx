import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export type SortOption = "newest" | "price-low" | "price-high" | "rating" | "popularity";

export interface PropertySortProps {
  sortBy?: SortOption;
  onSortChange?: (value: SortOption) => void;
  // Add the new props that are being used
  value?: string;
  onChange?: (value: string) => void;
}

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popularity", label: "Most Popular" },
];

const PropertySort: React.FC<PropertySortProps> = ({ 
  sortBy = "newest", 
  onSortChange,
  value,
  onChange
}) => {
  // Use either the old props or the new props
  const currentValue = value || sortBy;
  const handleChange = (newValue: string) => {
    if (onChange) {
      onChange(newValue);
    } else if (onSortChange) {
      onSortChange(newValue as SortOption);
    }
  };

  // Find the current sort option label
  const currentOption = sortOptions.find(option => option.value === currentValue);
  
  return (
    <div className="flex items-center">
      <span className="text-sm text-gray-500 mr-2">Sort by:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center">
            {currentOption?.label || "Newest"}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {sortOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => handleChange(option.value)}
              className={currentValue === option.value ? "bg-gray-100" : ""}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default PropertySort;
