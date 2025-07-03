// import React, { useState, useEffect } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { 
//   // Card, 
//   CardContent, 
//   CardHeader, 
//   CardTitle,
//   CardDescription 
// } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { 
//   AlertTriangle, 
//   CheckCircle2, 
//   Search,
//   MessageSquare,
//   Clock,
//   X,
//   Filter
// } from "lucide-react";
// import { createNotification, NotificationType } from "@/utils/notificationUtils";
// import { formatDistance } from "date-fns";

// type DisputeStatus = 'pending' | 'in_progress' | 'resolved' | 'closed';

// interface Dispute {
//   id: string;
//   user_id: string;
//   property_id: string | null;
//   booking_id: string | null;
//   transaction_id: string | null;
//   issue_type: string;
//   description: string;
//   status: DisputeStatus;
//   created_at: string;
//   updated_at: string;
//   user_profile?: {
//     full_name: string;
//     phone_number: string;
//   };
//   resolution_note?: string | null;
// }

// const DisputeResolution = () => {
//   const [disputes, setDisputes] = useState<Dispute[]>([]);
//   const [filteredDisputes, setFilteredDisputes] = useState<Dispute[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState<string>("all");
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [resolutionNote, setResolutionNote] = useState("");
//   const [newStatus, setNewStatus] = useState<DisputeStatus>("in_progress");
//   const [loadingAction, setLoadingAction] = useState<string | null>(null);
//   const { toast } = useToast();

//   // Fetch disputes
//   const fetchDisputes = async () => {
//     setIsLoading(true);
//     try {
//       // This is a mock implementation since the disputes table doesn't exist yet
//       // In a real implementation, you would query the disputes table
      
//       // Simulated data for demonstration
//       const mockDisputes: Dispute[] = [
//         {
//           id: "1",
//           user_id: "user-123",
//           property_id: "property-123",
//           booking_id: "booking-123",
//           transaction_id: null,
//           issue_type: "Booking Dispute",
//           description: "The property was not as described in the listing. There were issues with cleanliness.",
//           status: "pending",
//           created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
//           updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
//           user_profile: {
//             full_name: "John Doe",
//             phone_number: "+2348012345678"
//           }
//         },
//         {
//           id: "2",
//           user_id: "user-456",
//           property_id: "property-456",
//           booking_id: null,
//           transaction_id: "transaction-456",
//           issue_type: "Payment Dispute",
//           description: "I was charged twice for my booking. Please refund one of the payments.",
//           status: "in_progress",
//           created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
//           updated_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),     // 12 hours ago
//           user_profile: {
//             full_name: "Jane Smith",
//             phone_number: "+2347012345678"
//           },
//           resolution_note: "Investigating payment records."
//         },
//         {
//           id: "3",
//           user_id: "user-789",
//           property_id: null,
//           booking_id: null,
//           transaction_id: null,
//           issue_type: "Account Access",
//           description: "I cannot access my account after changing my phone number.",
//           status: "resolved",
//           created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days ago
//           updated_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),      // 2 hours ago
//           user_profile: {
//             full_name: "Samuel Johnson",
//             phone_number: "+2349012345678"
//           },
//           resolution_note: "Account access restored. Verified identity and updated contact information."
//         }
//       ];
      
//       setDisputes(mockDisputes);
      
//       // In a real implementation, you would use something like:
//       /*
//       const { data, error } = await supabase
//         .from("disputes")
//         .select(`
//           *,
//           user_profile:user_id(full_name, phone_number)
//         `)
//         .order("created_at", { ascending: false });
        
//       if (error) throw error;
//       setDisputes(data || []);
//       */
//     } catch (error: any) {
//       console.error("Error fetching disputes:", error);
//       toast({
//         title: "Failed to load disputes",
//         description: error.message || "Could not retrieve dispute tickets.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Filter disputes based on search and status
//   useEffect(() => {
//     let filtered = [...disputes];
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(dispute => dispute.status === statusFilter);
//     }
    
//     if (searchTerm) {
//       const lowerSearch = searchTerm.toLowerCase();
//       filtered = filtered.filter(dispute => 
//         dispute.description.toLowerCase().includes(lowerSearch) ||
//         dispute.user_profile?.full_name.toLowerCase().includes(lowerSearch) ||
//         dispute.issue_type.toLowerCase().includes(lowerSearch)
//       );
//     }
    
//     setFilteredDisputes(filtered);
//   }, [searchTerm, statusFilter, disputes]);

//   // Load disputes on component mount
//   useEffect(() => {
//     fetchDisputes();
//   }, []);

//   // Handle dispute status update
//   const handleUpdateDispute = async () => {
//     if (!selectedDispute) return;
    
//     setLoadingAction(selectedDispute.id);
    
//     try {
//       // Update dispute in database
//       // In a real implementation, you would update the disputes table
//       /*
//       const { error } = await supabase
//         .from("disputes")
//         .update({
//           status: newStatus,
//           resolution_note: resolutionNote,
//           updated_at: new Date().toISOString()
//         })
//         .eq("id", selectedDispute.id);
        
//       if (error) throw error;
//       */
      
//       // Send notification to user
//       await createNotification(
//         selectedDispute.user_id,
//         "dispute_update" as NotificationType, // This fixes the type error
//         `Dispute ${newStatus === "resolved" ? "Resolved" : "Updated"}`,
//         `Your dispute regarding ${selectedDispute.issue_type} has been ${newStatus}. ${resolutionNote}`,
//         {
//           disputeId: selectedDispute.id,
//           status: newStatus
//         },
//         null,
//         "/dashboard"
//       );
      
//       // Update local state
//       setDisputes(prevDisputes => 
//         prevDisputes.map(dispute => 
//           dispute.id === selectedDispute.id 
//             ? { 
//                 ...dispute, 
//                 status: newStatus,
//                 resolution_note: resolutionNote,
//                 updated_at: new Date().toISOString()
//               } 
//             : dispute
//         )
//       );
      
//       toast({
//         title: "Dispute Updated",
//         description: `The dispute has been marked as ${newStatus}.`,
//       });
      
//       setIsDialogOpen(false);
//       setResolutionNote("");
//     } catch (error: any) {
//       console.error("Error updating dispute:", error);
//       toast({
//         title: "Update Failed",
//         description: error.message || "Failed to update dispute status.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoadingAction(null);
//     }
//   };

//   // Format date for display
//   const formatTimeAgo = (dateString: string) => {
//     return formatDistance(new Date(dateString), new Date(), { addSuffix: true });
//   };

//   // Render status badge with appropriate color
//   const renderStatusBadge = (status: DisputeStatus) => {
//     switch (status) {
//       case "pending":
//         return <Badge variant="outline" className="bg-amber-50">Pending</Badge>;
//       case "in_progress":
//         return <Badge variant="secondary">In Progress</Badge>;
//       case "resolved":
//         return <Badge variant="default" className="bg-green-500">Resolved</Badge>;
//       case "closed":
//         return <Badge variant="secondary" className="bg-gray-500 text-white">Closed</Badge>;
//     }
//   };

//   return (
//     <Card className="w-full">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <AlertTriangle className="h-5 w-5" />
//           Dispute Resolution
//         </CardTitle>
//         <CardDescription>
//           Manage and resolve customer disputes and issues
//         </CardDescription>
        
//         <div className="flex flex-col sm:flex-row gap-4 mt-4">
//           <div className="relative flex-grow">
//             <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search disputes..."
//               className="pl-8"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
          
//           <Select value={statusFilter} onValueChange={setStatusFilter}>
//             <SelectTrigger className="w-[140px]">
//               <Filter className="h-4 w-4 mr-2" />
//               <SelectValue placeholder="Status" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Statuses</SelectItem>
//               <SelectItem value="pending">Pending</SelectItem>
//               <SelectItem value="in_progress">In Progress</SelectItem>
//               <SelectItem value="resolved">Resolved</SelectItem>
//               <SelectItem value="closed">Closed</SelectItem>
//             </SelectContent>
//           </Select>
          
//           <Button onClick={fetchDisputes}>Refresh</Button>
//         </div>
//       </CardHeader>
      
//       <CardContent>
//         {isLoading ? (
//           <div className="flex justify-center py-8">
//             <div className="animate-spin h-8 w-8 border-2 border-primary rounded-full border-t-transparent"></div>
//           </div>
//         ) : filteredDisputes.length === 0 ? (
//           <div className="text-center py-12">
//             <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
//             <h3 className="mt-4 text-lg font-medium">No disputes found</h3>
//             <p className="text-muted-foreground">
//               {searchTerm || statusFilter !== "all"
//                 ? "Try adjusting your search terms or filters"
//                 : "There are no dispute tickets at the moment"}
//             </p>
//           </div>
//         ) : (
//           <div className="rounded-md border">
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>User</TableHead>
//                   <TableHead>Issue Type</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Created</TableHead>
//                   <TableHead>Last Update</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {filteredDisputes.map((dispute) => (
//                   <TableRow key={dispute.id}>
//                     <TableCell>
//                       <div className="font-medium">{dispute.user_profile?.full_name || "Unknown User"}</div>
//                       <div className="text-sm text-muted-foreground">{dispute.user_profile?.phone_number || "No phone"}</div>
//                     </TableCell>
//                     <TableCell>{dispute.issue_type}</TableCell>
//                     <TableCell>{renderStatusBadge(dispute.status)}</TableCell>
//                     <TableCell>{formatTimeAgo(dispute.created_at)}</TableCell>
//                     <TableCell>{formatTimeAgo(dispute.updated_at)}</TableCell>
//                     <TableCell>
//                       <Button
//                         size="sm"
//                         variant={dispute.status === "pending" ? "default" : "outline"}
//                         onClick={() => {
//                           setSelectedDispute(dispute);
//                           setNewStatus(dispute.status === "pending" ? "in_progress" : dispute.status);
//                           setResolutionNote(dispute.resolution_note || "");
//                           setIsDialogOpen(true);
//                         }}
//                         disabled={loadingAction === dispute.id}
//                       >
//                         <MessageSquare className="h-4 w-4 mr-1" />
//                         {dispute.status === "pending" ? "Review" : "Update"}
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </div>
//         )}
//       </CardContent>
      
//       {/* Dispute Resolution Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle>Update Dispute Status</DialogTitle>
//             <DialogDescription>
//               {selectedDispute?.issue_type} - Reported {selectedDispute && formatTimeAgo(selectedDispute.created_at)}
//             </DialogDescription>
//           </DialogHeader>
          
//           {selectedDispute && (
//             <div className="space-y-4 py-2">
//               <div>
//                 <h4 className="text-sm font-medium mb-1">User</h4>
//                 <p>{selectedDispute.user_profile?.full_name || "Unknown User"}</p>
//                 <p className="text-sm text-muted-foreground">{selectedDispute.user_profile?.phone_number || "No phone"}</p>
//               </div>
              
//               <div>
//                 <h4 className="text-sm font-medium mb-1">Description</h4>
//                 <p className="text-sm border rounded-md p-2 bg-muted/50">{selectedDispute.description}</p>
//               </div>
              
//               <div className="space-y-2">
//                 <h4 className="text-sm font-medium">Update Status</h4>
//                 <Select value={newStatus} onValueChange={(value) => setNewStatus(value as DisputeStatus)}>
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="pending">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 mr-2" />
//                         Pending
//                       </div>
//                     </SelectItem>
//                     <SelectItem value="in_progress">
//                       <div className="flex items-center">
//                         <AlertTriangle className="h-4 w-4 mr-2" />
//                         In Progress
//                       </div>
//                     </SelectItem>
//                     <SelectItem value="resolved">
//                       <div className="flex items-center">
//                         <CheckCircle2 className="h-4 w-4 mr-2" />
//                         Resolved
//                       </div>
//                     </SelectItem>
//                     <SelectItem value="closed">
//                       <div className="flex items-center">
//                         <X className="h-4 w-4 mr-2" />
//                         Closed
//                       </div>
//                     </SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
              
//               <div className="space-y-2">
//                 <h4 className="text-sm font-medium">Resolution Notes</h4>
//                 <Textarea
//                   placeholder="Add notes about steps taken to resolve this dispute..."
//                   value={resolutionNote}
//                   onChange={(e) => setResolutionNote(e.target.value)}
//                   rows={4}
//                 />
//               </div>
//             </div>
//           )}
          
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => setIsDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleUpdateDispute}
//               disabled={loadingAction === selectedDispute?.id}
//             >
//               {loadingAction ? "Updating..." : "Update Status"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </Card>
//   );
// };

// export default DisputeResolution;
