
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { formatCurrency } from "@/utils/paymentUtils";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface PriceFilterPanelProps {
  show: boolean;
  initialPriceRange: [number, number];
  onApplyPriceFilter: (priceRange: [number, number]) => void;
}

const PriceFilterPanel = ({ show, initialPriceRange, onApplyPriceFilter }: PriceFilterPanelProps) => {
  const [priceRange, setPriceRange] = useState<[number, number]>(initialPriceRange);

  if (!show) return null;

  return (
    <Card className="absolute right-0 mt-2 z-50 w-80 shadow-lg animate-in fade-in slide-in-from-top-5 duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Price Range</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-2">
          <Slider
            defaultValue={[priceRange[0], priceRange[1]]}
            min={1000}
            max={1000000}
            step={1000}
            value={[priceRange[0], priceRange[1]]}
            onValueChange={(value) => setPriceRange([value[0], value[1]])}
            className="mt-6"
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>{formatCurrency(priceRange[0])}</span>
          <span>{formatCurrency(priceRange[1])}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setPriceRange([1000, 1000000])}
          className="mr-2"
        >
          Reset
        </Button>
        <Button 
          size="sm"
          className="bg-propitious-primary hover:bg-propitious-primary/90"
          onClick={() => onApplyPriceFilter(priceRange)}
        >
          Apply
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PriceFilterPanel;
