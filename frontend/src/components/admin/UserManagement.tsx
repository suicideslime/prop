// import React, { useState, useEffect } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { 
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow
// } from "@/components/ui/table";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { 
//   Card, 
//   CardContent, 
//   CardHeader, 
//   CardTitle 
// } from "@/components/ui/card";
// import {
//   Pagination,
//   PaginationContent,
//   PaginationEllipsis,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination";
// import { Search, UserCog, Shield, UserX, CheckCircle } from "lucide-react";
// import { UserProfile, UserRole } from "@/utils/userUtils";

// const UserManagement = () => {
//   const [users, setUsers] = useState<UserProfile[]>([]);
//   const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [userAction, setUserAction] = useState<"suspend" | "verify" | "promote" | null>(null);
//   const [loadingAction, setLoadingAction] = useState("");
//   const { toast } = useToast();
//   const pageSize = 10;
  
//   // Fetch users
//   const fetchUsers = async () => {
//     setIsLoading(true);
//     try {
//       // TODO: Implement user fetching logic
//       // This would typically involve fetching user profiles from a backend
//       // and mapping them to UserProfile objects
//       // For now, we'll use a placeholder implementation
//       const usersWithRoles = [
//         {
//           id: 1,
//           full_name: "John Doe",
//           phone_number: "+1 (555) 123-4567",
//           is_homeowner: true,
//           roles: ["admin"]
//         },
//         {
//           id: 2,
//           full_name: "Jane Smith",
//           phone_number: "+1 (555) 234-5678",
//           is_homeowner: false,
//           roles: []
//         },
//         {
//           id: 3,
//           full_name: "Bob Johnson",
//           phone_number: "+1 (555) 345-6789",
//           is_homeowner: true,
//           roles: ["homeowner"]
//         }
//       ];
      
//       setUsers(usersWithRoles);
//       setTotalPages(Math.ceil(usersWithRoles.length / pageSize));
//     } catch (error: any) {
//       console.error("Error fetching users:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load users",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };
  
//   // Apply filters and pagination
//   useEffect(() => {
//     let filtered = [...users];
    
//     if (searchTerm) {
//       const lowerSearch = searchTerm.toLowerCase();
//       filtered = filtered.filter(user => 
//         (user.full_name?.toLowerCase().includes(lowerSearch)) || 
//         (user.phone_number?.toLowerCase().includes(lowerSearch))
//       );
//     }
    
//     setFilteredUsers(filtered);
//     setTotalPages(Math.ceil(filtered.length / pageSize));
//   }, [searchTerm, users]);
  
//   // Load users on component mount
//   useEffect(() => {
//     fetchUsers();
//   }, []);
  
//   // Get current page of users
//   const getCurrentPageUsers = () => {
//     const startIndex = (currentPage - 1) * pageSize;
//     return filteredUsers.slice(startIndex, startIndex + pageSize);
//   };
  
//   // Handle user action (suspend, verify, promote)
//   const handleUserAction = async () => {
//     if (!selectedUser || !userAction) return;
    
//     setLoadingAction(`${userAction}-${selectedUser.id}`);
    
//     try {
//       switch (userAction) {
//         case "suspend":
//           // Implement suspend logic here
//           // This would typically involve updating user status in the database
//           toast({
//             title: "User Suspended",
//             description: `${selectedUser.full_name} has been suspended.`,
//           });
//           break;
          
//         case "verify":
//           // Implement verification logic here
//           toast({
//             title: "User Verified",
//             description: `${selectedUser.full_name} has been verified.`,
//           });
//           break;
          
//         case "promote":
//           // Add admin role
//           // TODO: Implement promote logic here
//           toast({
//             title: "User Promoted",
//             description: `${selectedUser.full_name} has been promoted to admin.`,
//           });
//           break;
//       }
      
//       // Refresh the user list
//       await fetchUsers();
//       setIsDialogOpen(false);
//     } catch (error: any) {
//       console.error(`Error during ${userAction} action:`, error);
//       toast({
//         title: "Action Failed",
//         description: `Failed to ${userAction} user.`,
//         variant: "destructive",
//       });
//     } finally {
//       setLoadingAction("");
//     }
//   };
  
//   // Open dialog for user action
//   const openUserActionDialog = (user: UserProfile, action: "suspend" | "verify" | "promote") => {
//     setSelectedUser(user);
//     setUserAction(action);
//     setIsDialogOpen(true);
//   };
  
//   // Render user role badges
//   const renderUserRoles = (user: UserProfile) => {
//     if (!user.roles || user.roles.length === 0) {
//       return <Badge variant="outline">User</Badge>;
//     }
    
//     return user.roles.map((role: string, index: number) => {
//       let variant: "default" | "secondary" | "destructive" | "outline" = "outline";
      
//       if (role === "admin") variant = "destructive";
//       else if (role === "homeowner") variant = "secondary";
      
//       return (
//         <Badge key={index} variant={variant} className="mr-1">
//           {role}
//         </Badge>
//       );
//     });
//   };
  
//   return (
//     <Card className="w-full">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <UserCog className="h-5 w-5" />
//           User Management
//         </CardTitle>
        
//         <div className="flex flex-col sm:flex-row gap-4 mt-4">
//           <div className="relative flex-grow">
//             <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search users..."
//               className="pl-8"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <Button onClick={fetchUsers}>Refresh</Button>
//         </div>
//       </CardHeader>
      
//       <CardContent>
//         {isLoading ? (
//           <div className="flex justify-center py-8">
//             <div className="animate-spin h-8 w-8 border-2 border-primary rounded-full border-t-transparent"></div>
//           </div>
//         ) : (
//           <>
//             <div className="rounded-md border">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Contact</TableHead>
//                     <TableHead>Role</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {getCurrentPageUsers().map((user) => (
//                     <TableRow key={user.id}>
//                       <TableCell className="font-medium">{user.full_name || "N/A"}</TableCell>
//                       <TableCell>{user.phone_number || "No phone"}</TableCell>
//                       <TableCell>{renderUserRoles(user)}</TableCell>
//                       <TableCell>
//                         {user.is_homeowner ? (
//                           <Badge variant="secondary">Homeowner</Badge>
//                         ) : (
//                           <Badge variant="outline">Renter</Badge>
//                         )}
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex space-x-2">
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => openUserActionDialog(user, "verify")}
//                             disabled={loadingAction === `verify-${user.id}`}
//                           >
//                             <CheckCircle className="h-4 w-4 mr-1" />
//                             Verify
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => openUserActionDialog(user, "suspend")}
//                             disabled={loadingAction === `suspend-${user.id}`}
//                           >
//                             <UserX className="h-4 w-4 mr-1" />
//                             Suspend
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => openUserActionDialog(user, "promote")}
//                             disabled={loadingAction === `promote-${user.id}` || (user.roles && user.roles.includes("admin"))}
//                           >
//                             <Shield className="h-4 w-4 mr-1" />
//                             Admin
//                           </Button>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
            
//             {/* Pagination */}
//             {totalPages > 1 && (
//               <Pagination className="mt-4">
//                 <PaginationContent>
//                   <PaginationItem>
//                     <PaginationPrevious 
//                       onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//                       className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
//                     />
//                   </PaginationItem>
                  
//                   {Array.from({ length: totalPages }).map((_, i) => (
//                     <PaginationItem key={i}>
//                       <PaginationLink 
//                         isActive={currentPage === i + 1}
//                         onClick={() => setCurrentPage(i + 1)}
//                       >
//                         {i + 1}
//                       </PaginationLink>
//                     </PaginationItem>
//                   ))}
                  
//                   <PaginationItem>
//                     <PaginationNext 
//                       onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//                       className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
//                     />
//                   </PaginationItem>
//                 </PaginationContent>
//               </Pagination>
//             )}
//           </>
//         )}
//       </CardContent>
      
//       {/* User Action Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>
//               {userAction === "suspend"
//                 ? "Suspend User"
//                 : userAction === "verify"
//                 ? "Verify User"
//                 : "Promote User to Admin"}
//             </DialogTitle>
//             <DialogDescription>
//               {userAction === "suspend"
//                 ? "This will suspend the user account. They will not be able to login until unsuspended."
//                 : userAction === "verify"
//                 ? "This will mark the user as verified."
//                 : "This will give the user admin privileges on the platform."}
//             </DialogDescription>
//           </DialogHeader>
          
//           {selectedUser && (
//             <div className="py-4">
//               <p className="font-bold">{selectedUser.full_name}</p>
//               <p className="text-sm text-muted-foreground">{selectedUser.phone_number || "No phone number"}</p>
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
//               variant={userAction === "suspend" ? "destructive" : "default"}
//               onClick={handleUserAction}
//               disabled={!!loadingAction}
//             >
//               {loadingAction ? "Processing..." : `Confirm ${userAction}`}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </Card>
//   );
// };

// export default UserManagement;
