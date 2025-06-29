
import { useState } from "react";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const HeroBanner = () => {
  const [searchType, setSearchType] = useState("buy");
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would redirect to search results
    console.log("Searching for:", searchQuery, "in", location, "for", searchType);
  };

  return (
    <section 
      className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20 md:py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Find Your Dream Home in Africa
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Propitious connects homeowners with tenants looking for their ideal living spaces.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
          <Tabs defaultValue={searchType} onValueChange={setSearchType} className="w-full">
            <div className="bg-gray-50 p-3 border-b">
              <TabsList className="grid grid-cols-3">
                <TabsTrigger value="buy">Buy</TabsTrigger>
                <TabsTrigger value="rent">Rent</TabsTrigger>
                <TabsTrigger value="shortlet">Shortlet</TabsTrigger>
              </TabsList>
            </div>
            
            <form onSubmit={handleSearch} className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                <div className="md:col-span-3 relative">
                  <div className="absolute left-3 top-3 text-gray-400">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="What are you looking for?"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border text-black"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <div className="md:col-span-3 relative">
                  <div className="absolute left-3 top-3 text-gray-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Where? (City, Area, or State)"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border text-black"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                
                <div className="md:col-span-1">
                  <Button 
                    type="submit" 
                    className="w-full h-full bg-propitious-primary hover:bg-propitious-primary/90"
                  >
                    <Search className="mr-2 h-4 w-4" /> Search
                  </Button>
                </div>
              </div>
            </form>
          </Tabs>
        </div>
        
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <div className="flex items-center bg-white/10 backdrop-blur-sm py-2 px-4 rounded-full text-sm">
            <div className="h-2 w-2 bg-green-400 rounded-full mr-2"></div>
            <span>2,500+ Available Properties</span>
          </div>
          
          <div className="flex items-center bg-white/10 backdrop-blur-sm py-2 px-4 rounded-full text-sm">
            <div className="h-2 w-2 bg-blue-400 rounded-full mr-2"></div>
            <span>300+ Verified Homeowners</span>
          </div>
          
          <div className="flex items-center bg-white/10 backdrop-blur-sm py-2 px-4 rounded-full text-sm">
            <div className="h-2 w-2 bg-purple-400 rounded-full mr-2"></div>
            <span>50+ African Cities</span>
          </div>
          
          <div className="flex items-center bg-white/10 backdrop-blur-sm py-2 px-4 rounded-full text-sm">
            <div className="h-2 w-2 bg-yellow-400 rounded-full mr-2"></div>
            <span>100% Secure Payments</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
