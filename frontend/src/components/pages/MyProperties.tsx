import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import DashboardNav from "@/components/DashboardNav";
import { Button } from "@/components/ui/button";
import { getUserProperties, deleteProperty } from "@/utils/propertyUtils";
import { useToast } from "@/hooks/use-toast";
import { Loader2, AlertTriangle, RefreshCw, FileText, Upload, AlertCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import PropertyVerificationBadge from "frontend/src/components/property/PropertyVerificationBadge";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const MyProperties = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [propertyToDelete, setPropertyToDelete] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Fetch properties using React Query
  const {
    data: properties,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["userProperties", refreshTrigger],
    queryFn: getUserProperties,
    retry: 2,
    staleTime: 30000, // 30 seconds
  });

  // Automatically refetch on page load or navigation
  useEffect(() => {
    console.log("MyProperties: Component mounted or refreshed");
    refetch();
  }, [refetch]);

  // Manual refresh handler 
  const handleRefresh = () => {
    console.log("Manual refresh requested");
    setRefreshTrigger(prev => prev + 1);
    toast({
      title: "Refreshing properties",
      description: "Getting your latest property listings...",
    });
  };

  const handleManageProperty = (id: string) => {
    navigate(`/property/${id}`);
  };

  const handleDeleteProperty = async () => {
    if (!propertyToDelete) return;

    try {
      await deleteProperty(propertyToDelete);
      toast({
        title: "Property deleted",
        description: "Your property has been successfully removed",
      });
      refetch(); // Refresh the list
      setPropertyToDelete(null);
    } catch (error: any) {
      console.error("Error deleting property:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete property",
        variant: "destructive",
      });
    }
  };

  if (isError) {
    console.error("Error fetching properties:", error);
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block">
        <DashboardNav />
      </aside>
      <main className="flex-1 flex flex-col">
        <div className="md:hidden">
          <DashboardNav />
        </div>
        <section className="p-6 max-w-3xl mx-auto w-full">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Properties</h1>
            <div className="flex space-x-2">
              <Button 
                variant="outline"
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center gap-1"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <Button asChild className="bg-propitious-primary text-white">
                <a href="/list-property">+ Add Property</a>
              </Button>
            </div>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-propitious-primary" />
            </div>
          ) : isError ? (
            <div className="bg-red-50 p-4 rounded-md flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h3 className="font-medium text-red-800">Error loading properties</h3>
                <p className="text-sm text-red-600">
                  {error instanceof Error ? error.message : "Please try again later"}
                </p>
                <Button 
                  variant="outline" 
                  className="mt-2 text-red-600" 
                  onClick={() => refetch()}
                >
                  Try Again
                </Button>
              </div>
            </div>
          ) : !properties || properties.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-lg shadow p-6">
              <h3 className="mb-2 font-medium">No properties found</h3>
              <p className="text-gray-500 mb-4">You haven't listed any properties yet, or your recently listed properties may still be processing.</p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Button
                  onClick={handleRefresh}
                  variant="outline"
                  className="flex items-center gap-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh List
                </Button>
                <Button
                  onClick={() => navigate("/list-property")}
                  className="bg-propitious-primary hover:bg-propitious-primary/90"
                >
                  List Your First Property
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {properties.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-lg shadow p-4 flex justify-between items-center"
                >
                  <div>
                    <h2 className="font-medium">{p.title}</h2>
                    <div className="text-gray-500 text-sm">₦{p.price.toLocaleString()}</div>
                    <div
                      className="inline-block text-xs font-semibold px-3 py-0.5 mt-2 rounded-full"
                      style={{
                        background: p.upload_paid ? "#E21B70" : "#F3F4F6",
                        color: p.upload_paid ? "#fff" : "#444",
                      }}
                    >
                      {p.upload_paid ? "Listed" : "Pending"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="text-propitious-primary border-propitious-primary"
                      onClick={() => handleManageProperty(p.id)}
                    >
                      Manage
                    </Button>
                    <Button
                      variant="outline"
                      className="text-red-500 border-red-300 hover:bg-red-50"
                      onClick={() => setPropertyToDelete(p.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <AlertDialog open={!!propertyToDelete} onOpenChange={() => setPropertyToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              property listing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProperty}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

const PropertyCard = ({ property, onDelete }: { property: any; onDelete: () => void }) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(property.price);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // ... existing delete code ...
  };
  
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Edit Property",
      description: "Edit functionality coming soon",
    });
  };
  
  const handleManageVerification = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/verification/property/${property.id}`);
  };
  
  // Define additional status information
  const isVerified = property.verification_status === 'approved';
  const isPending = ['pending', 'under_review', 'additional_info_required'].includes(property.verification_status);
  
  return (
    <div 
      className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => navigate(`/property/${property.id}`)}
    >
      {/* Image Section */}
      <div className="relative">
        <img
          src={property.images[0] || '/placeholder-property.jpg'}
          alt={property.title}
          className="h-40 w-full object-cover"
        />
        <div className="absolute bottom-2 left-2">
          <Badge className="bg-propitious-primary text-white">{formattedPrice}</Badge>
        </div>
        
        {/* Verification status badge */}
        {property.verification_status && (
          <div className="absolute top-2 right-2">
            <PropertyVerificationBadge status={property.verification_status} showText={false} />
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1 truncate">{property.title}</h3>
        <p className="text-sm text-gray-600 mb-2 truncate">{property.location}</p>
        
        <div className="flex justify-between text-sm text-gray-600 mb-3">
          <span>{property.bedrooms} beds</span>
          <span>{property.bathrooms} baths</span>
          <span>{property.size || 'N/A'} sqm</span>
        </div>
        
        {/* Listing Status */}
        <div className="mb-3">
          {!isVerified && (
            <Alert variant="default" className="py-2 text-xs bg-amber-50 border-amber-200">
              <AlertCircle className="h-3 w-3 text-amber-500 mr-1" />
              <AlertDescription className="text-amber-800">
                {isPending ? "Not listed - Verification pending" : "Not listed - Verification failed"}
              </AlertDescription>
            </Alert>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-between mt-2">
          <div className="space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="h-8"
            >
              Edit
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              className="h-8"
            >
              Delete
            </Button>
          </div>
          
          {!isVerified && (
            <Button
              variant="default"
              size="sm"
              onClick={handleManageVerification}
              className="h-8"
            >
              {isPending ? (
                <>
                  <FileText className="h-3.5 w-3.5 mr-1" />
                  Verify 
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5 mr-1" />
                  Resubmit
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProperties;
