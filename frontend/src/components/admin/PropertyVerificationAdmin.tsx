// import React, { useState, useEffect } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { 
//   Card, 
//   CardContent, 
//   CardDescription, 
//   CardFooter, 
//   CardHeader, 
//   CardTitle 
// } from "@/components/ui/card";
// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   // TabsTrigger,
// } from "@/components/ui/tabs";
// import {
//   AlertCircle,
//   CheckCircle,
//   Clock,
//   FileText,
//   AlertTriangle,
//   Shield,
//   Search,
//   X,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Textarea } from "@/components/ui/textarea";
// import { Separator } from "@/components/ui/separator";
// import { 
//   getPendingVerificationProperties, 
//   PropertyVerificationStatus,
//   updatePropertyVerificationStatus,
//   convertToVerificationStatus,
//   PropertyWithVerification,
//   deleteProperty
// } from "@/utils/propertyUtils";
// import PropertyVerificationBadge from "../property/PropertyVerificationBadge";
// import { createNotification } from "@/utils/notificationUtils";
// import { formatCurrency } from "@/utils/paymentUtils";

// // Use the PropertyWithVerification interface directly
// const PropertyVerificationAdmin = () => {
//   const [properties, setProperties] = useState<PropertyWithVerification[]>([]);
//   const [filteredProperties, setFilteredProperties] = useState<PropertyWithVerification[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState<string>("pending");
//   const [selectedProperty, setSelectedProperty] = useState<PropertyWithVerification | null>(null);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [verificationStatus, setVerificationStatus] = useState<PropertyVerificationStatus>("under_review");
//   const [verificationNotes, setVerificationNotes] = useState("");
//   const [actionLoading, setActionLoading] = useState<string | null>(null);
//   const { toast } = useToast();

//   // Fetch properties pending verification
//   const fetchProperties = async () => {
//     setIsLoading(true);
//     try {
//       console.log("Admin: Fetching properties for verification");
//       const propertiesData = await getPendingVerificationProperties();
//       console.log(`Admin: Fetched ${propertiesData.length} properties`, propertiesData);
//       setProperties(propertiesData);
//       setFilteredProperties(propertiesData);
//     } catch (error) {
//       console.error("Error fetching properties:", error);
//       toast({
//         title: "Failed to load properties",
//         description: "Could not retrieve properties for verification.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Load properties on component mount
//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   // Filter properties when search term or active tab changes
//   useEffect(() => {
//     let filtered = [...properties];
    
//     // Filter by search term
//     if (searchTerm) {
//       filtered = filtered.filter(
//         (property) =>
//           property.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           property.location?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     // Filter by status tab
//     if (activeTab !== "all") {
//       filtered = filtered.filter(
//         (property) => property.verification_status === activeTab
//       );
//     }
    
//     setFilteredProperties(filtered);
//   }, [searchTerm, properties, activeTab]);

//   // Handle property selection for verification
//   const handleSelectProperty = (property: PropertyWithVerification) => {
//     setSelectedProperty(property);
//     setVerificationStatus(property.verification_status as PropertyVerificationStatus || "under_review");
//     setVerificationNotes(property.verification_notes || "");
//     setIsDialogOpen(true);
//   };

//   // Update verification status for a property
//   const handleUpdateStatus = async () => {
//     if (!selectedProperty) return;

//     try {
//       // Update verification status
//       const { data, error } = await supabase
//         .from('properties')
//         .update({
//           verification_status: verificationStatus,
//           verification_notes: verificationNotes
//         })
//         .eq('id', selectedProperty.id);
        
//       if (error) throw error;

//       // If status is approved, update listed status in a separate call
//       if (verificationStatus === "approved") {
//         const { error: listError } = await supabase
//           .from('properties')
//           .update({ 
//             listed: true 
//           })
//           .eq('id', selectedProperty.id);
          
//         if (listError) throw listError;
//       }

//       // Create notification for the property owner
//       const notificationType = verificationStatus === "approved" 
//         ? "property_verified" 
//         : verificationStatus === "rejected"
//         ? "property_rejected"
//         : "system";

//       const notificationTitle = verificationStatus === "approved"
//         ? "Property Verified"
//         : verificationStatus === "rejected"
//         ? "Property Verification Failed"
//         : verificationStatus === "under_review"
//         ? "Property Under Review"
//         : "Property Verification Update";

//       const notificationMessage = verificationStatus === "approved"
//         ? `Your property "${selectedProperty.title}" has been verified and is now live.`
//         : verificationStatus === "rejected"
//         ? `Your property "${selectedProperty.title}" verification was rejected. Please check the notes for details.`
//         : verificationStatus === "under_review"
//         ? `Your property "${selectedProperty.title}" is under review by our team.`
//         : `There's an update to your property "${selectedProperty.title}" verification status.`;

//       await createNotification(
//         selectedProperty.owner_id,
//         notificationType,
//         notificationTitle,
//         notificationMessage,
//         {
//           propertyId: selectedProperty.id,
//           status: verificationStatus,
//           notes: verificationNotes
//         },
//         selectedProperty.id,
//         `/property/${selectedProperty.id}`
//       );

//       toast({
//         title: "Status Updated",
//         description: `Property verification status has been updated to ${verificationStatus}.`,
//       });

//       // Refresh the properties list
//       await fetchProperties();
//       setIsDialogOpen(false);
//     } catch (error) {
//       console.error("Error updating verification status:", error);
//       toast({
//         title: "Update Failed",
//         description: "Failed to update the verification status.",
//         variant: "destructive",
//       });
//     }
//   };

//   // Approve property instantly
//   const handleApprove = async (property: PropertyWithVerification) => {
//     setActionLoading(property.id);
//     try {
//       // First update verification status
//       const success = await updatePropertyVerificationStatus(property.id, 'approved', 'Approved by admin');
      
//       // No need to manually set listed property since updatePropertyVerificationStatus 
//       // handles it when status is 'approved'
      
//       if (success) {
//         toast({ title: 'Property Approved', description: `"${property.title}" is now live.` });
//         await fetchProperties();
//       } else {
//         throw new Error('Failed to approve property');
//       }
//     } catch (error) {
//       toast({ title: 'Approval Failed', description: 'Could not approve property.', variant: 'destructive' });
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   // Delete property instantly
//   const handleDelete = async (property: PropertyWithVerification) => {
//     if (!window.confirm(`Are you sure you want to delete "${property.title}"? This cannot be undone.`)) return;
//     setActionLoading(property.id);
//     try {
//       console.log('Attempting to delete property:', property.id);
//       await deleteProperty(property.id);
//       console.log('Property deleted successfully:', property.id);
//       // Optimistically remove from UI
//       setProperties((prev) => prev.filter((p) => p.id !== property.id));
//       setFilteredProperties((prev) => prev.filter((p) => p.id !== property.id));
//       toast({ title: 'Property Deleted', description: `"${property.title}" has been deleted.` });
//       // No need to call fetchProperties() here; realtime will handle it
//     } catch (error) {
//       console.error('Delete property error:', error);
//       toast({ title: 'Delete Failed', description: 'Could not delete property.', variant: 'destructive' });
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   // Format date for display
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   // Render document count badge
//   const renderDocumentCount = (property: PropertyWithVerification) => {
//     const count = property.verification_documents?.length || 0;
//     return (
//       <Badge variant="outline" className="ml-2">
//         {count} {count === 1 ? "document" : "documents"}
//       </Badge>
//     );
//   };

//   return (
//     <Card className="w-full">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Shield className="h-5 w-5" />
//           Property Verification Dashboard
//         </CardTitle>
//         <CardDescription>
//           Review and verify property listings before they go live
//         </CardDescription>

//         <div className="flex flex-col sm:flex-row gap-4 mt-4">
//           <div className="relative flex-grow">
//             <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search properties..."
//               className="pl-8"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             {searchTerm && (
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 className="absolute right-0 top-0 h-full"
//                 onClick={() => setSearchTerm("")}
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             )}
//           </div>
//           <Button onClick={fetchProperties}>Refresh</Button>
//         </div>
//       </CardHeader>

//       <CardContent>
//         <Tabs 
//           defaultValue="pending" 
//           value={activeTab}
//           onValueChange={setActiveTab}
//           className="w-full"
//         >
//           <TabsList className="grid grid-cols-4 mb-4">
//             <TabsTrigger value="all">All</TabsTrigger>
//             <TabsTrigger value="pending">Pending</TabsTrigger>
//             <TabsTrigger value="under_review">Under Review</TabsTrigger>
//             <TabsTrigger value="additional_info_required">Need Info</TabsTrigger>
//           </TabsList>

//           <TabsContent value={activeTab} className="mt-0">
//             {isLoading ? (
//               <div className="flex justify-center py-8">
//                 <div className="animate-spin h-8 w-8 border-2 border-primary rounded-full border-t-transparent"></div>
//               </div>
//             ) : filteredProperties.length === 0 ? (
//               <div className="text-center py-8">
//                 <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
//                 <h3 className="mt-4 text-lg font-medium">No properties found</h3>
//                 <p className="text-muted-foreground">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : `No properties with status "${activeTab}" found`}
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {filteredProperties.map((property) => (
//                   <Card key={property.id} className="overflow-hidden">
//                     <div className="bg-gray-50 p-4 flex flex-wrap gap-4 items-center justify-between">
//                       <div>
//                         <h3 className="font-medium truncate">{property.title}</h3>
//                         <p className="text-sm text-muted-foreground truncate">
//                           {property.location}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <PropertyVerificationBadge status={property.verification_status} />
//                         {renderDocumentCount(property)}
//                       </div>
//                     </div>
//                     <CardContent className="p-4 bg-white">
//                       <div className="flex flex-wrap justify-between gap-4">
//                         <div>
//                           <p className="text-sm">
//                             <span className="text-muted-foreground">Price:</span>{" "}
//                             <span className="font-medium">{formatCurrency(property.price)}</span>
//                           </p>
//                           <p className="text-sm">
//                             <span className="text-muted-foreground">Submitted:</span>{" "}
//                             {formatDate(property.created_at)}
//                           </p>
//                         </div>
//                         <div className="flex gap-2">
//                           <Button
//                             size="sm"
//                             variant="default"
//                             disabled={actionLoading === property.id}
//                             onClick={() => handleApprove(property)}
//                           >
//                             {actionLoading === property.id ? 'Approving...' : 'Approve'}
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="destructive"
//                             disabled={actionLoading === property.id}
//                             onClick={() => handleDelete(property)}
//                           >
//                             {actionLoading === property.id ? 'Deleting...' : 'Delete'}
//                           </Button>
//                           <Button
//                             onClick={() => handleSelectProperty(property)}
//                             className="ml-auto"
//                           >
//                             Review Property
//                           </Button>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </CardContent>

//       {/* Verification Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="max-w-lg">
//           <DialogHeader>
//             <DialogTitle>Review Property Verification</DialogTitle>
//             <DialogDescription>
//               {selectedProperty?.title} - {selectedProperty?.location}
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-4 my-2">
//             <div className="space-y-2">
//               <h4 className="text-sm font-medium">Current Status</h4>
//               <PropertyVerificationBadge 
//                 status={selectedProperty?.verification_status || "pending"} 
//                 size="md" 
//               />
//             </div>

//             <div className="space-y-2">
//               <h4 className="text-sm font-medium">Documents</h4>
//               {selectedProperty?.verification_documents &&
//               selectedProperty.verification_documents.length > 0 ? (
//                 <div className="space-y-2">
//                   {selectedProperty.verification_documents.map((doc, idx) => (
//                     <div key={idx} className="flex items-center gap-2 p-2 border rounded-md">
//                       <FileText className="h-4 w-4 text-blue-500" />
//                       <div className="flex-1 min-w-0">
//                         <p className="text-sm font-medium truncate">
//                           {doc.documentType}
//                         </p>
//                         {doc.description && (
//                           <p className="text-xs text-muted-foreground truncate">
//                             {doc.description}
//                           </p>
//                         )}
//                       </div>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         asChild
//                       >
//                         <a href={doc.documentUrl} target="_blank" rel="noopener noreferrer">
//                           View
//                         </a>
//                       </Button>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-sm text-muted-foreground">No documents provided</p>
//               )}
//             </div>

//             <Separator />

//             <div className="space-y-2">
//               <h4 className="text-sm font-medium">Update Verification Status</h4>
//               <Select
//                 value={verificationStatus}
//                 onValueChange={(val) => 
//                   setVerificationStatus(val as PropertyVerificationStatus)
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectGroup>
//                     <SelectLabel>Verification Status</SelectLabel>
//                     <SelectItem value="under_review">Under Review</SelectItem>
//                     <SelectItem value="approved">Approved</SelectItem>
//                     <SelectItem value="rejected">Rejected</SelectItem>
//                     <SelectItem value="additional_info_required">Additional Info Required</SelectItem>
//                   </SelectGroup>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="space-y-2">
//               <h4 className="text-sm font-medium">Notes</h4>
//               <Textarea
//                 placeholder="Add verification notes or feedback for the property owner..."
//                 value={verificationNotes}
//                 onChange={(e) => setVerificationNotes(e.target.value)}
//                 rows={4}
//               />
//             </div>
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={handleUpdateStatus}>
//               {verificationStatus === "approved" ? (
//                 <CheckCircle className="mr-2 h-4 w-4" />
//               ) : verificationStatus === "rejected" ? (
//                 <X className="mr-2 h-4 w-4" />
//               ) : verificationStatus === "additional_info_required" ? (
//                 <AlertTriangle className="mr-2 h-4 w-4" />
//               ) : (
//                 <Clock className="mr-2 h-4 w-4" />
//               )}
//               Update Status
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </Card>
//   );
// };

// export default PropertyVerificationAdmin;
