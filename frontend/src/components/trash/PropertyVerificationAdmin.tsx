import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, CheckCircle, Clock, FileText, Search, Shield } from "lucide-react";
import { VerificationStatus, PropertyWithVerification } from "@/types/supabase";
import { propertiesAPI } from "@/utils/apiClient";

// Define PropertyWithVerification interface using the appropriate type from supabase.ts
interface Property extends PropertyWithVerification {
  // Additional properties can be defined here if needed
}

const PropertyVerificationAdmin = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [verificationNote, setVerificationNote] = useState("");
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterProperties();
  }, [properties, searchQuery, statusFilter]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await propertiesAPI.getPendingVerificationProperties();

      // Cast the data to our interface with proper typing
      const propertiesWithVerification = data.map((property: any) => ({
        ...property,
        verification_status: (property.verification_status as VerificationStatus) || 'pending',
        verification_documents: property.verification_documents || [],
        verification_notes: property.verification_notes || null,
        listed: property.listed || false
      })) as Property[];

      setProperties(propertiesWithVerification);
      setFilteredProperties(propertiesWithVerification);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProperties = () => {
    let filtered = [...properties];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        property => 
          property.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          property.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(property => property.verification_status === statusFilter);
    }

    setFilteredProperties(filtered);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
  };

  const handleOpenPropertyDetails = (property: Property) => {
    setSelectedProperty(property);
    setVerificationNote(property.verification_notes || "");
    setOpenDialog(true);
  };

  const handleUpdateStatus = async (propertyId: string, status: VerificationStatus) => {
    try {
      const updatedProperty = await propertiesAPI.updatePropertyVerificationStatus(
        propertyId,
        status,
        verificationNote || undefined
      );

      // Update the local state
      setProperties(prev => 
        prev.map(p => 
          p.id === propertyId 
            ? { 
                ...p, 
                verification_status: status, 
                verification_notes: verificationNote,
                listed: status === 'approved'
              } 
            : p
        )
      );
      
      // Close the dialog
      setOpenDialog(false);
    } catch (error) {
      console.error('Error updating property status:', error);
    }
  };

  const getStatusBadge = (status: VerificationStatus) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Verified</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case "under_review":
        return <Badge className="bg-blue-500"><Shield className="h-3 w-3 mr-1" />Under Review</Badge>;
      case "rejected":
        return <Badge className="bg-red-500"><AlertTriangle className="h-3 w-3 mr-1" />Rejected</Badge>;
      case "additional_info_required":
        return <Badge className="bg-orange-500"><AlertTriangle className="h-3 w-3 mr-1" />Info Required</Badge>;
      case "not_submitted":
        return <Badge className="bg-gray-400"><Shield className="h-3 w-3 mr-1" />Not Submitted</Badge>;
      default:
        return <Badge className="bg-gray-500">{status}</Badge>;
    }
  };
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Property Verification</h2>
        <div className="flex items-center space-x-2">
          <Search className="h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search properties..."
            className="w-[250px]"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>
      
      <Tabs defaultValue="all" value={statusFilter} onValueChange={handleStatusFilterChange}>
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="under_review">Under Review</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>
        
        <TabsContent value={statusFilter} className="space-y-4 mt-4">
          {loading ? (
            <div className="text-center py-4">Loading properties...</div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-4 text-gray-500">
              No properties found matching the criteria
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden">
                  <div 
                    className="h-40 bg-cover bg-center"
                    style={{ 
                      backgroundImage: property.image_url 
                        ? `url(${property.image_url})` 
                        : 'url(/placeholder.svg)' 
                    }}
                  ></div>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg line-clamp-1">{property.title}</CardTitle>
                      {getStatusBadge(property.verification_status)}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{property.location}</p>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <p className="text-sm line-clamp-2">{property.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleOpenPropertyDetails(property)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Review Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      {selectedProperty && (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex justify-between items-center">
                <span>Property Verification Review</span>
                {getStatusBadge(selectedProperty.verification_status)}
              </DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <div 
                  className="h-48 bg-cover bg-center rounded-md"
                  style={{ 
                    backgroundImage: selectedProperty.image_url 
                      ? `url(${selectedProperty.image_url})` 
                      : 'url(/placeholder.svg)' 
                  }}
                ></div>
                <h3 className="font-medium mt-2">{selectedProperty.title}</h3>
                <p className="text-sm text-gray-500">{selectedProperty.location}</p>
                <div className="mt-2">
                  <p className="text-sm">{selectedProperty.description}</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="font-medium">Bedrooms:</span> {selectedProperty.bedrooms}
                  </div>
                  <div>
                    <span className="font-medium">Bathrooms:</span> {selectedProperty.bathrooms}
                  </div>
                  <div>
                    <span className="font-medium">Price:</span> ₦{selectedProperty.price.toLocaleString()}
                  </div>
                  <div>
                    <span className="font-medium">Size:</span> {selectedProperty.size || "N/A"}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-1">Verification Notes</h4>
                  <Textarea 
                    placeholder="Add notes about the property verification..."
                    value={verificationNote}
                    onChange={(e) => setVerificationNote(e.target.value)}
                    rows={6}
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <Button 
                    onClick={() => handleUpdateStatus(selectedProperty.id, "approved")}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve Property
                  </Button>
                  <Button 
                    onClick={() => handleUpdateStatus(selectedProperty.id, "under_review")}
                    variant="outline" 
                    className="w-full"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Mark as Under Review
                  </Button>
                  <Button 
                    onClick={() => handleUpdateStatus(selectedProperty.id, "rejected")}
                    variant="outline" 
                    className="w-full text-red-600 border-red-600 hover:bg-red-50"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Reject Property
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default PropertyVerificationAdmin;
