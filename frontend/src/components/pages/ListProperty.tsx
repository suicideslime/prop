import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Upload, Loader2, AlertCircle } from "lucide-react";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import DashboardNav from "@/components/DashboardNav";
import ImageUpload from "frontend/src/components/property/ImageUpload";
import PaymentModal from "@/components/payment/PaymentModal";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { LISTING_FEE } from "@/utils/paymentUtils";
import { createProperty, PropertyFormValues, getUserProperties } from "@/utils/propertyUtils";
import OwnershipDocumentUpload from "frontend/src/components/property/OwnershipDocumentUpload";
import PropertyVerificationBadge from "frontend/src/components/property/PropertyVerificationBadge";
import { PropertyVerificationDocument } from "@/utils/propertyUtils";

const propertyFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.string().min(1, "Price is required"),
  location: z.string().min(1, "Location is required"),
  description: z.string().min(1, "Description is required"),
  bedrooms: z.string().min(1, "Number of bedrooms is required"),
  bathrooms: z.string().min(1, "Number of bathrooms is required"),
  size: z.string().optional(),
  accepts_installments: z.boolean().default(false),
  allows_room_sharing: z.boolean().default(false),
});

const ListProperty = () => {
  const [images, setImages] = useState<string[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [formData, setFormData] = useState<PropertyFormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userProperties, setUserProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [limitExceeded, setLimitExceeded] = useState(false);
  const [ownershipDocuments, setOwnershipDocuments] = useState<PropertyVerificationDocument[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscription, isLoading: isLoadingSubscription } = useSubscription();

  useEffect(() => {
    const fetchUserProperties = async () => {
      if (!user) {
        setError("You must be logged in to list a property.");
        setIsLoading(false);
        return;
      }
      try {
        const properties = await getUserProperties();
        setUserProperties(properties);
      } catch (error) {
        setError("Failed to load your properties. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserProperties();
  }, [user]);

  useEffect(() => {
    if (!isLoadingSubscription && !isLoading && subscription && subscription.features) {
      const propertyCount = userProperties.length;
      const propertyLimit = subscription.features.maxProperties;
      if (propertyCount >= propertyLimit) {
        setLimitExceeded(true);
      } else {
        setLimitExceeded(false);
      }
    }
  }, [userProperties, subscription, isLoadingSubscription, isLoading]);

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      accepts_installments: false,
      allows_room_sharing: false,
    },
  });

  const handleSubmit = async (data: PropertyFormValues) => {
    try {
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please log in to list a property.",
          variant: "destructive",
        });
        return;
      }

      // Check image count against subscription limit
      if (images.length > subscription.features.maxImages) {
        toast({
          title: "Image Limit Exceeded",
          description: `Your subscription allows a maximum of ${subscription.features.maxImages} images per property.`,
          variant: "destructive",
        });
        return;
      }
      
      // Ensure we have at least one image
      if (images.length === 0) {
        toast({
          title: "Images Required",
          description: "Please upload at least one image of your property.",
          variant: "destructive",
        });
        return;
      }
      
      // Ensure we have at least one ownership document
      if (ownershipDocuments.length === 0) {
        toast({
          title: "Ownership Verification Required",
          description: "Please upload at least one document to verify your ownership of this property.",
          variant: "destructive",
        });
        return;
      }
      
      setFormData(data);
      setIsPaymentModalOpen(true);
    } catch (error) {
      console.error("Error preparing property listing:", error);
      toast({
        title: "Error",
        description: "Failed to prepare property listing.",
        variant: "destructive",
      });
    }
  };

  const handlePaymentSuccess = async (reference: string) => {
    try {
      if (!formData) return;
      
      setIsSubmitting(true);
      console.log("Payment successful with reference:", reference);
      console.log("Creating property with form data:", formData);
      
      // Save to Supabase
      const property = await createProperty(formData, images, ownershipDocuments);
      
      if (!property) {
        throw new Error("Failed to create property listing after payment");
      }
      
      console.log("Property created successfully:", property);
      
      toast({
        title: "Success",
        description: "Property listing created successfully and pending verification.",
      });
      
      // Wait a moment before redirecting to ensure database operations complete
      setTimeout(() => {
        navigate("/my-properties");
      }, 1000);
    } catch (error: any) {
      console.error("Error saving property:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to create property listing.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setIsPaymentModalOpen(false);
    }
  };

  if (error) {
    return (
      <div className="flex min-h-screen bg-gray-50 items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow p-8 text-center">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
          {!user && (
            <Button variant="outline" className="mt-2" onClick={() => navigate('/login')}>Go to Login</Button>
          )}
        </div>
      </div>
    );
  }

  if (isLoading || isLoadingSubscription) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <aside className="hidden md:block">
          <DashboardNav />
        </aside>
        <main className="flex-1 p-6 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <Loader2 className="h-10 w-10 animate-spin text-gray-400" />
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block">
        <DashboardNav />
      </aside>
      <main className="flex-1">
        <div className="md:hidden">
          <DashboardNav />
        </div>
        <div className="p-6 max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">List Your Property</h1>
            <p className="text-gray-600 mt-2">Fill in the details below to list your property.</p>
          </div>

          <Alert variant="default" className="mb-6 bg-blue-50 border-blue-200">
            <AlertCircle className="h-4 w-4 text-blue-500" />
            <AlertTitle className="text-blue-700">Property Verification Required</AlertTitle>
            <AlertDescription className="text-blue-600">
              Your property will be reviewed by our team before it is visible to the public. This helps ensure all listings are legitimate.
              <div className="mt-1">
                <PropertyVerificationBadge status="pending" />
              </div>
            </AlertDescription>
          </Alert>

          {limitExceeded ? (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Subscription Limit Reached</AlertTitle>
              <AlertDescription>
                You have reached the limit of {subscription.features.maxProperties} properties for your {subscription.tier} subscription.
                <div className="mt-4">
                  <Button 
                    onClick={() => navigate('/subscriptions')}
                    variant="outline"
                    className="mr-2"
                  >
                    Upgrade Subscription
                  </Button>
                  <Button 
                    onClick={() => navigate('/my-properties')}
                    variant="secondary"
                  >
                    View My Properties
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          ) : (
            <div className="bg-white rounded-lg shadow p-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                  <ImageUpload 
                    images={images} 
                    onChange={setImages} 
                    maxImages={subscription.features.maxImages}
                  />
                  {images.length > subscription.features.maxImages && (
                    <Alert variant="default" className="bg-amber-50 border-amber-200">
                      <AlertCircle className="h-4 w-4 text-amber-600" />
                      <AlertTitle className="text-amber-800">Image Limit</AlertTitle>
                      <AlertDescription className="text-amber-700">
                        Your {subscription.tier} subscription allows a maximum of {subscription.features.maxImages} images per property. 
                        Please remove {images.length - subscription.features.maxImages} image(s).
                      </AlertDescription>
                    </Alert>
                  )}

                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Property Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Luxury 3 Bedroom Apartment" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price (₦)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 500000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Lekki Phase 1, Lagos" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="bedrooms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bedrooms</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bathrooms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bathrooms</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="size"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Size (sqm)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your property..."
                            className="h-32"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex flex-col gap-4">
                    <FormField
                      control={form.control}
                      name="accepts_installments"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="!mt-0">Accepts Installment Payments</FormLabel>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="allows_room_sharing"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="!mt-0">Allows Room Sharing</FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Ownership Document Upload Section */}
                  <div className="border-t pt-6 mt-6">
                    <OwnershipDocumentUpload
                      documents={ownershipDocuments}
                      onChange={setOwnershipDocuments}
                      maxDocuments={5}
                    />
                  </div>

                  <div className="border-t pt-6 mt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold">Listing Fee</h3>
                        <p className="text-sm text-gray-600">A one-time fee to list your property</p>
                      </div>
                      <div className="text-lg font-semibold">₦{LISTING_FEE.toLocaleString()}</div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-propitious-primary" 
                      disabled={
                        isSubmitting || 
                        images.length > subscription.features.maxImages || 
                        images.length === 0 || 
                        ownershipDocuments.length === 0
                      }
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" /> List Property
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}
        </div>
      </main>
      
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        amount={LISTING_FEE}
        description="Property Listing Fee"
        paymentType="property"
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default ListProperty;
