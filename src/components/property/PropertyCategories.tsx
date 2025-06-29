
import { Home, Building, Castle, TreePine } from "lucide-react";

interface PropertyCategoriesProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const PropertyCategories = ({ activeTab, onTabChange }: PropertyCategoriesProps) => {
  return (
    <div className="flex overflow-x-auto pb-2 gap-4 w-full md:w-auto">
      <button 
        className={`category-button flex flex-col items-center p-3 rounded-lg border min-w-[80px] ${activeTab === "all" ? "active" : ""}`}
        onClick={() => onTabChange("all")}
      >
        <Home className="h-6 w-6 mb-1" />
        <span className="text-sm">All</span>
      </button>
      
      <button 
        className={`category-button flex flex-col items-center p-3 rounded-lg border min-w-[80px] ${activeTab === "house" ? "active" : ""}`}
        onClick={() => onTabChange("house")}
      >
        <Home className="h-6 w-6 mb-1" />
        <span className="text-sm">Houses</span>
      </button>
      
      <button 
        className={`category-button flex flex-col items-center p-3 rounded-lg border min-w-[80px] ${activeTab === "apartment" ? "active" : ""}`}
        onClick={() => onTabChange("apartment")}
      >
        <Building className="h-6 w-6 mb-1" />
        <span className="text-sm">Apartments</span>
      </button>
      
      <button 
        className={`category-button flex flex-col items-center p-3 rounded-lg border min-w-[80px] ${activeTab === "premium" ? "active" : ""}`}
        onClick={() => onTabChange("premium")}
      >
        <Castle className="h-6 w-6 mb-1" />
        <span className="text-sm">Premium</span>
      </button>
      
      <button 
        className={`category-button flex flex-col items-center p-3 rounded-lg border min-w-[80px] ${activeTab === "land" ? "active" : ""}`}
        onClick={() => onTabChange("land")}
      >
        <TreePine className="h-6 w-6 mb-1" />
        <span className="text-sm">Land</span>
      </button>
    </div>
  );
};

export default PropertyCategories;
