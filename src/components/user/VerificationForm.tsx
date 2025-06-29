
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VerificationStatus } from "@/types/supabase";
import VerificationBadge from "./VerificationBadge";
import { toVerificationStatus } from "@/utils/userUtils";

// Mock functions for now - will be replaced with real API calls later
const mockUploadDocument = async (file: File): Promise<string> => {
  // Simulate an API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return a fake URL
  return URL.createObjectURL(file);
};

const mockSubmitVerification = async (): Promise<void> => {
  // Simulate an API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // This would normally communicate with the backend
  return;
};

const idSchema = z.object({
  idType: z.enum(["nationalId", "passport", "driverLicense"], {
    required_error: "Please select an ID type",
  }),
  idNumber: z.string().min(5, "ID number must be at least 5 characters"),
  idDocument: z.instanceof(File, { message: "Please upload your ID document" })
    .refine((file) => file.size <= 5000000, "File size must be less than 5MB")
    .refine(
      (file) => ["image/jpeg", "image/png", "application/pdf"].includes(file.type),
      "File must be JPEG, PNG, or PDF"
    ),
});

const addressSchema = z.object({
  addressLine1: z.string().min(3, "Address must be at least 3 characters"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(2, "Postal code is required"),
  addressDocument: z.instanceof(File, { message: "Please upload proof of address" })
    .refine((file) => file.size <= 5000000, "File size must be less than 5MB")
    .refine(
      (file) => ["image/jpeg", "image/png", "application/pdf"].includes(file.type),
      "File must be JPEG, PNG, or PDF"
    ),
});

const additionalSchema = z.object({
  businessName: z.string().optional(),
  taxId: z.string().optional(),
  description: z.string().optional(),
  businessDocument: z.optional(
    z.instanceof(File)
      .refine((file) => file.size <= 5000000, "File size must be less than 5MB")
      .refine(
        (file) => ["image/jpeg", "image/png", "application/pdf"].includes(file.type),
        "File must be JPEG, PNG, or PDF"
      )
  ),
});

const VerificationForm = () => {
  const { toast } = useToast();
  const { user, verificationStatus, refreshUserProfile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("identity");
  const [uploadedDocs, setUploadedDocs] = useState({
    idDocument: null,
    addressDocument: null,
    businessDocument: null,
  });

  // Form for ID verification
  const idForm = useForm<z.infer<typeof idSchema>>({
    resolver: zodResolver(idSchema),
    defaultValues: {
      idType: undefined,
      idNumber: "",
    },
  });

  // Form for address verification
  const addressForm = useForm<z.infer<typeof addressSchema>>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
    },
  });

  // Form for additional information
  const additionalForm = useForm<z.infer<typeof additionalSchema>>({
    resolver: zodResolver(additionalSchema),
    defaultValues: {
      businessName: "",
      taxId: "",
      description: "",
    },
  });

  const handleFileUpload = async (
    file: File, 
    docType: "idDocument" | "addressDocument" | "businessDocument"
  ) => {
    if (!user?.id) return null;
    
    try {
      const documentUrl = await mockUploadDocument(file);
      setUploadedDocs(prev => ({ ...prev, [docType]: documentUrl }));
      return documentUrl;
    } catch (error) {
      console.error("Error uploading document:", error);
      toast({
        variant: "destructive",
        title: "Upload failed",
        description: "There was an error uploading your document. Please try again.",
      });
      return null;
    }
  };

  const submitVerificationRequest = async () => {
    if (!user?.id) return;
    
    setIsSubmitting(true);
    try {
      await mockSubmitVerification();
      
      toast({
        title: "Verification submitted",
        description: "Your verification request has been submitted successfully!",
      });
      
      // In a real implementation, this would refresh the user profile from the server
      // For now, we'll simulate it by refreshing after a delay
      setTimeout(() => {
        refreshUserProfile();
      }, 1000);
    } catch (error) {
      console.error("Error submitting verification:", error);
      toast({
        variant: "destructive",
        title: "Submission failed",
        description: "There was an error submitting your verification. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmitIdForm = async (data: z.infer<typeof idSchema>) => {
    const documentUrl = await handleFileUpload(data.idDocument, "idDocument");
    if (documentUrl) {
      setActiveTab("address");
    }
  };

  const onSubmitAddressForm = async (data: z.infer<typeof addressSchema>) => {
    const documentUrl = await handleFileUpload(data.addressDocument, "addressDocument");
    if (documentUrl) {
      setActiveTab("additional");
    }
  };

  const onSubmitAdditionalForm = async (data: z.infer<typeof additionalSchema>) => {
    if (data.businessDocument) {
      await handleFileUpload(data.businessDocument, "businessDocument");
    }
    await submitVerificationRequest();
  };

  // If user is already verified or has a pending verification
  if (verificationStatus && ["approved", "pending", "under_review"].includes(verificationStatus)) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Verification Status
            <VerificationBadge status={toVerificationStatus(verificationStatus)} />
          </CardTitle>
          <CardDescription>
            {verificationStatus === "approved" 
              ? "Your account has been successfully verified."
              : "Your verification is being processed."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {verificationStatus === "pending" && (
            <p>Your verification documents have been submitted and are pending review.</p>
          )}
          {verificationStatus === "under_review" && (
            <p>Our team is currently reviewing your verification documents.</p>
          )}
          {verificationStatus === "approved" && (
            <p>You have full access to all platform features. Thank you for verifying your account!</p>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Account Verification</CardTitle>
        <CardDescription>
          Verify your account to access advanced features and build trust with other users.
          {verificationStatus && <VerificationBadge status={toVerificationStatus(verificationStatus)} />}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="identity">Identity</TabsTrigger>
            <TabsTrigger value="address">Address</TabsTrigger>
            <TabsTrigger value="additional">Additional</TabsTrigger>
          </TabsList>
          
          <TabsContent value="identity">
            <Form {...idForm}>
              <form onSubmit={idForm.handleSubmit(onSubmitIdForm)} className="space-y-4">
                <FormField
                  control={idForm.control}
                  name="idType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID Type</FormLabel>
                      <FormControl>
                        <select 
                          className="w-full p-2 border rounded-md" 
                          {...field}
                        >
                          <option value="">Select ID Type</option>
                          <option value="nationalId">National ID</option>
                          <option value="passport">Passport</option>
                          <option value="driverLicense">Driver's License</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={idForm.control}
                  name="idNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your ID number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={idForm.control}
                  name="idDocument"
                  render={({ field: { value, onChange, ...fieldProps } }) => (
                    <FormItem>
                      <FormLabel>Upload ID Document</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/jpeg,image/png,application/pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onChange(file);
                            }}
                            {...fieldProps}
                          />
                          {uploadedDocs.idDocument && (
                            <span className="text-green-500 text-sm">Uploaded</span>
                          )}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Upload a clear photo or scan of your ID (JPEG, PNG, or PDF, max 5MB)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Continue
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </TabsContent>
          
          <TabsContent value="address">
            <Form {...addressForm}>
              <form onSubmit={addressForm.handleSubmit(onSubmitAddressForm)} className="space-y-4">
                <FormField
                  control={addressForm.control}
                  name="addressLine1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address Line 1</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your street address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={addressForm.control}
                  name="addressLine2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address Line 2 (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Apartment, suite, unit, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={addressForm.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                          <Input placeholder="City" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={addressForm.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>State/Province</FormLabel>
                        <FormControl>
                          <Input placeholder="State" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={addressForm.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Postal Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Postal/ZIP code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={addressForm.control}
                  name="addressDocument"
                  render={({ field: { value, onChange, ...fieldProps } }) => (
                    <FormItem>
                      <FormLabel>Upload Proof of Address</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/jpeg,image/png,application/pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onChange(file);
                            }}
                            {...fieldProps}
                          />
                          {uploadedDocs.addressDocument && (
                            <span className="text-green-500 text-sm">Uploaded</span>
                          )}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Upload a utility bill, bank statement, or other official document showing your address (not older than 3 months)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab("identity")}
                  >
                    Back
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" />
                        Continue
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>
          
          <TabsContent value="additional">
            <Form {...additionalForm}>
              <form onSubmit={additionalForm.handleSubmit(onSubmitAdditionalForm)} className="space-y-4">
                <FormField
                  control={additionalForm.control}
                  name="businessName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your business name" {...field} />
                      </FormControl>
                      <FormDescription>
                        If you're a property manager or company, provide your business name
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={additionalForm.control}
                  name="taxId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tax ID / Business Registration (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your tax ID or business registration number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={additionalForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Add any relevant information about yourself or your business"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={additionalForm.control}
                  name="businessDocument"
                  render={({ field: { value, onChange, ...fieldProps } }) => (
                    <FormItem>
                      <FormLabel>Business Documentation (Optional)</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/jpeg,image/png,application/pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onChange(file);
                            }}
                            {...fieldProps}
                          />
                          {uploadedDocs.businessDocument && (
                            <span className="text-green-500 text-sm">Uploaded</span>
                          )}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Upload business registration, licenses, or other relevant documents
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab("address")}
                  >
                    Back
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Verification"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col items-start">
        <p className="text-sm text-muted-foreground">
          Verification typically takes 1-3 business days. You'll be notified by email once your verification is complete.
        </p>
      </CardFooter>
    </Card>
  );
};

export default VerificationForm;
