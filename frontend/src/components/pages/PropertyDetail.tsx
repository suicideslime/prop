import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PropertyHeader from "frontend/src/components/property/PropertyHeader";
import PropertyImageGallery from "frontend/src/components/property/PropertyImageGallery";
import PropertyMainInfo from "frontend/src/components/property/PropertyMainInfo";
import PropertyFeatures from "frontend/src/components/property/PropertyFeatures";
import PropertyDetails from "frontend/src/components/property/PropertyDetails";
import PropertyReviews from "frontend/src/components/property/PropertyReviews";
import PropertyMapView from "frontend/src/components/property/PropertyMapView";
import BookingForm from "frontend/src/components/property/BookingForm";
import PropertyActions from "frontend/src/components/property/PropertyActions";
import { formatPropertyData, convertToVerificationStatus } from "@/utils/propertyUtils";
import { PropertyData } from "@/components/PropertyCard";
import { Eye, ArrowLeft, Heart } from "lucide-react";
import OwnershipVerificationInfo from "frontend/src/components/property/OwnershipVerificationInfo";

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<PropertyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        if (!id) return;
        
        // TODO: Fetch property data from the backend
        // For now, we'll use a local data structure
        const formattedProperty = formatPropertyData({
          id: id,
          title: "Sample Property",
          address: "123 Main St, Anytown, USA",
          price: 200000,
          size: 1500,
          beds: 3,
          baths: 2,
          accepts_installments: true,
          allows_room_sharing: true,
          images: ["https://via.placeholder.com/600x400?text=Sample+Image"],
          isLocationHidden: false,
          isVerified: true,
          verificationStatus: "approved",
          verification_documents: [],
          ownerId: "sampleOwnerId"
        });
        
        setProperty(formattedProperty);
      } catch (err) {
        console.error('Failed to fetch property:', err);
        setError('Failed to load property details');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
    // Here would be the logic to save favorite status to database
  };
  
  const handleShareProperty = () => {
    // Share functionality would go here
    alert("Share functionality not implemented yet");
  };
  
  const handleAddReview = () => {
    // Add review functionality would go here
    // This is needed for the PropertyReviews component
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Skeleton className="h-10 w-3/4 mb-4" />
        <Skeleton className="h-[400px] w-full mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-60 w-full" />
          </div>
          <div>
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container mx-auto py-16 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">
          {error || "Property not found"}
        </h2>
        <p className="text-gray-600 mb-6">
          The property you are looking for might have been removed or is
          temporarily unavailable.
        </p>
        <Button onClick={() => navigate("/properties")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Properties
        </Button>
      </div>
    );
  }

  // Check if current user is the property owner
  const isOwner = false; // TODO: Implement owner check

  return (
    <>
      <Helmet>
        <title>{property.title} | Propitious Home Finder</title>
        <meta name="description" content={property.description} />
      </Helmet>

      <div className="container mx-auto py-8 px-4">
        <PropertyHeader 
          title={property.title}
          address={property.address}
          isLocationHidden={property.isLocationHidden}
          isVerified={property.isVerified}
          isFavorite={isFavorite}
          onFavoriteClick={handleFavoriteToggle}
          onShare={handleShareProperty}
        />

        <div className="mb-6">
          <PropertyImageGallery 
            images={property.images || []} 
            propertyType="standard"
            isAuthenticated={true}
            isFavorite={isFavorite}
            onFavoriteClick={handleFavoriteToggle}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PropertyMainInfo
              title={property.title}
              price={property.price}
              location={property.address}
              serviceFee={Math.round(property.price * 0.02)}
              isLocationHidden={property.isLocationHidden}
              beds={property.beds}
              baths={property.baths}
              size={property.size}
              acceptsInstallments={property.accepts_installments}
              allowsRoomSharing={property.allows_room_sharing}
            />

            {isOwner && property.verificationStatus && (
              <OwnershipVerificationInfo 
                verificationStatus={convertToVerificationStatus(property.verificationStatus)}
                isOwner={true}
                documentCount={property.verification_documents?.length || 0}
              />
            )}
            
            {!isOwner && property.isVerified && (
              <OwnershipVerificationInfo 
                verificationStatus="approved"
                isOwner={false}
              />
            )}
            
            <PropertyDetails 
              title={property.title}
              address={property.address}
              beds={property.beds}
              baths={property.baths}
              size={property.size}
              isLocationHidden={property.isLocationHidden || false}
              description={property.description} 
            />
            
            <PropertyFeatures
              beds={property.beds}
              baths={property.baths}
              size={property.size}
              acceptsInstallments={property.accepts_installments}
              allowsRoomSharing={property.allows_room_sharing}
            />

            {property.lat && property.lng && (
              <PropertyMapView
                lat={property.lat}
                lng={property.lng}
                isVisible={!property.isLocationHidden}
              />
            )}

            <PropertyReviews 
              propertyId={id || ""}
              onAddReview={handleAddReview}
            />
          </div>

          <div className="space-y-4">
            <BookingForm
              propertyId={id || ""}
              price={property.price}
              ownerId={property.ownerId || ""}
            />
            
            <PropertyActions
              propertyId={id || ""}
              ownerId={property.ownerId || ""}
              isLocationRevealed={!property.isLocationHidden}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyDetail;
