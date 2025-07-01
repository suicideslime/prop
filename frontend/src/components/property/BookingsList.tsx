
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { getUserBookings, updateBookingStatus, getUserBookingStats, BookingWithDetails } from "@/utils/bookingUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, isBefore, parseISO, addDays, isAfter, isWithinInterval } from "date-fns";
import { Loader2, Calendar, Check, X, MessageSquare, Clock, Download, Filter, ChevronDown, ArrowDown, ArrowUp, List } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BookingsListProps {
  isOwner?: boolean;
  statusFilter?: string;
  searchTerm?: string;
  sortOrder?: string;
}

interface BookingStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  cancelled: number;
}

const ITEMS_PER_PAGE = 5;

const BookingsList = ({ 
  isOwner = false, 
  statusFilter = "all", 
  searchTerm = "", 
  sortOrder = "newest" 
}: BookingsListProps) => {
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<BookingWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<BookingWithDetails | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [actionLoading, setActionLoading] = useState(false);
  const [bookingStats, setBookingStats] = useState<BookingStats | null>(null);
  const [calendarView, setCalendarView] = useState(false);
  const [exportFormat, setExportFormat] = useState<'csv' | 'pdf'>('csv');
  const [dateFilter, setDateFilter] = useState<'all' | 'upcoming' | 'past' | 'thisWeek' | 'thisMonth'>('all');
  const { toast } = useToast();

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const data = await getUserBookings();
      setBookings(data);
      
      // Also fetch booking stats
      const stats = await getUserBookingStats();
      setBookingStats(stats);
    } catch (error: any) {
      console.error("Error fetching bookings:", error);
      toast({
        title: "Error",
        description: "Failed to fetch bookings",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let results = [...bookings];
    
    // Apply status filter
    if (statusFilter !== "all") {
      results = results.filter(booking => booking.status === statusFilter);
    }
    
    // Apply date filters
    const today = new Date();
    if (dateFilter === 'upcoming') {
      results = results.filter(booking => 
        isAfter(new Date(booking.start_date), today)
      );
    } else if (dateFilter === 'past') {
      results = results.filter(booking => 
        isBefore(new Date(booking.start_date), today)
      );
    } else if (dateFilter === 'thisWeek') {
      const endOfWeek = addDays(today, 7);
      results = results.filter(booking => 
        isWithinInterval(new Date(booking.start_date), {
          start: today,
          end: endOfWeek
        })
      );
    } else if (dateFilter === 'thisMonth') {
      const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      results = results.filter(booking => 
        isWithinInterval(new Date(booking.start_date), {
          start: today,
          end: endOfMonth
        })
      );
    }
    
    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(booking => 
        booking.properties?.title?.toLowerCase().includes(term) || 
        booking.properties?.location?.toLowerCase().includes(term) ||
        booking.tenant?.fullName?.toLowerCase().includes(term)
      );
    }
    
    // Apply sorting
    results.sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      } else if (sortOrder === "oldest") {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      } else if (sortOrder === "upcoming") {
        const dateA = new Date(a.start_date);
        const dateB = new Date(b.start_date);
        
        // Put past dates at the end
        if (isBefore(dateA, new Date()) && !isBefore(dateB, new Date())) {
          return 1;
        } else if (!isBefore(dateA, new Date()) && isBefore(dateB, new Date())) {
          return -1;
        }
        
        // Sort future dates in ascending order
        return dateA.getTime() - dateB.getTime();
      }
      return 0;
    });
    
    setFilteredBookings(results);
    setCurrentPage(1); // Reset pagination when filters change
  }, [bookings, statusFilter, searchTerm, sortOrder, dateFilter]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredBookings.length / ITEMS_PER_PAGE);
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleUpdateStatus = async (bookingId: string, status: 'approved' | 'rejected' | 'cancelled') => {
    setActionLoading(true);
    try {
      await updateBookingStatus(bookingId, status, notes);
      
      const message = {
        approved: "Booking has been approved",
        rejected: "Booking has been rejected",
        cancelled: "Booking has been cancelled"
      };
      
      toast({
        title: "Status Updated",
        description: message[status],
        variant: "default",
      });
      
      // Refresh bookings list
      fetchBookings();
    } catch (error: any) {
      console.error("Error updating booking status:", error);
      toast({
        title: "Error",
        description: "Failed to update booking status",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
      setDialogOpen(false);
    }
  };

  const openConfirmDialog = (booking: BookingWithDetails) => {
    setSelectedBooking(booking);
    setNotes(booking.notes || "");
    setDialogOpen(true);
  };
  
  const exportBookings = () => {
    if (filteredBookings.length === 0) {
      toast({
        title: "No bookings to export",
        description: "There are no bookings matching your current filters",
        variant: "destructive",
      });
      return;
    }
    
    try {
      if (exportFormat === 'csv') {
        // Generate CSV
        const headers = ['Property', 'Location', 'Start Date', 'End Date', 'Status', 'Tenant'];
        const csvData = filteredBookings.map(booking => [
          booking.properties?.title || '',
          booking.properties?.location || '',
          booking.start_date,
          booking.end_date,
          booking.status,
          isOwner ? (booking.tenant?.fullName || '') : ''
        ]);
        
        // Convert to CSV string
        const csvContent = [
          headers.join(','),
          ...csvData.map(row => row.join(','))
        ].join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `bookings_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
          title: "Export Successful",
          description: "Bookings have been exported to CSV",
          variant: "default",
        });
      } else {
        // For PDF export, we'd typically use a library like jsPDF
        // But for this example, just show a toast
        toast({
          title: "PDF Export",
          description: "PDF export functionality would be implemented here",
          variant: "default",
        });
      }
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export bookings",
        variant: "destructive",
      });
    }
  };

  const renderBookingActions = (booking: BookingWithDetails) => {
    if (isOwner && booking.status === 'pending') {
      return (
        <div className="flex gap-2 mt-2">
          <Button 
            size="sm" 
            className="bg-green-500 hover:bg-green-600"
            onClick={() => openConfirmDialog(booking)}
            disabled={actionLoading}
          >
            <Check className="h-4 w-4 mr-1" /> Approve
          </Button>
          <Button 
            size="sm" 
            variant="destructive"
            onClick={() => openConfirmDialog(booking)}
            disabled={actionLoading}
          >
            <X className="h-4 w-4 mr-1" /> Reject
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {}}
            disabled={actionLoading}
          >
            <MessageSquare className="h-4 w-4 mr-1" /> Message
          </Button>
        </div>
      );
    }
    
    if (!isOwner && booking.status === 'pending') {
      return (
        <Button 
          size="sm" 
          variant="outline" 
          className="mt-2"
          onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
          disabled={actionLoading}
        >
          Cancel Request
        </Button>
      );
    }
    
    if (booking.status === 'approved') {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              size="sm"
              variant="outline"
              className="mt-2"
              disabled={actionLoading}
            >
              Manage Booking
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => {}} disabled={actionLoading}>
              <MessageSquare className="h-4 w-4 mr-2" /> Message
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
              disabled={actionLoading}
              className="text-red-500 focus:text-red-500"
            >
              <X className="h-4 w-4 mr-2" /> Cancel Booking
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
    
    return null;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-500">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      case 'cancelled':
        return <Badge variant="outline" className="text-gray-500">Cancelled</Badge>;
      default:
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
    }
  };

  const isPastBooking = (dateStr: string) => {
    const date = parseISO(dateStr);
    return isBefore(date, new Date());
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-propitious-primary" />
      </div>
    );
  }

  // Render booking stats dashboard
  const renderBookingStats = () => {
    if (!bookingStats) return null;
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{bookingStats.total}</div>
            <p className="text-sm text-gray-500">Total Bookings</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{bookingStats.pending}</div>
            <p className="text-sm text-yellow-700">Pending</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{bookingStats.approved}</div>
            <p className="text-sm text-green-700">Approved</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{bookingStats.rejected}</div>
            <p className="text-sm text-red-700">Rejected</p>
          </CardContent>
        </Card>
        <Card className="bg-gray-50">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{bookingStats.cancelled}</div>
            <p className="text-sm text-gray-700">Cancelled</p>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render booking list header with export and view toggle
  const renderListHeader = () => {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
        <div className="flex items-center mb-3 sm:mb-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCalendarView(false)}
            className={`rounded-r-none ${!calendarView ? 'bg-gray-100' : ''}`}
          >
            <List className="h-4 w-4 mr-1" /> List
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCalendarView(true)}
            className={`rounded-l-none ${calendarView ? 'bg-gray-100' : ''}`}
          >
            <Calendar className="h-4 w-4 mr-1" /> Calendar
          </Button>
        </div>
        
        <div className="flex space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-1" />
                Date Filter
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setDateFilter('all')}>
                All Dates
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDateFilter('upcoming')}>
                Upcoming
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDateFilter('past')}>
                Past Bookings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDateFilter('thisWeek')}>
                This Week
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDateFilter('thisMonth')}>
                This Month
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-1" />
                Export
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Export Format</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => { setExportFormat('csv'); exportBookings(); }}>
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => { setExportFormat('pdf'); exportBookings(); }}>
                Export as PDF
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                {sortOrder === "newest" ? (
                  <><ArrowDown className="h-4 w-4 mr-1" /> Newest</>
                ) : sortOrder === "oldest" ? (
                  <><ArrowUp className="h-4 w-4 mr-1" /> Oldest</>
                ) : (
                  <><Calendar className="h-4 w-4 mr-1" /> Upcoming</>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Sort Order</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {}}>
                Newest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}}>
                Oldest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}}>
                Upcoming First
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    );
  };

  if (filteredBookings.length === 0) {
    return (
      <div className="space-y-6">
        {renderBookingStats()}
        {renderListHeader()}
        <div className="text-center py-8">
          <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-3" />
          <h3 className="text-lg font-medium mb-1">No bookings found</h3>
          <p className="text-gray-500 mb-4">
            {isOwner 
              ? statusFilter !== "all" 
                ? `No ${statusFilter} property viewing requests found.`
                : "You don't have any property viewing requests yet."
              : statusFilter !== "all"
                ? `No ${statusFilter} property viewings found.`
                : "You haven't scheduled any property viewings yet."
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {renderBookingStats()}
      {renderListHeader()}
      
      <div className="space-y-4">
        {paginatedBookings.map((booking) => (
          <Card key={booking.id} className={`p-4 ${isPastBooking(booking.start_date) ? 'bg-gray-50' : ''}`}>
            <div className="flex flex-col sm:flex-row justify-between">
              <div className="space-y-1 mb-3 sm:mb-0">
                <div className="flex items-start gap-2 mb-1">
                  {getStatusBadge(booking.status)}
                  {isPastBooking(booking.start_date) && booking.status !== 'cancelled' && (
                    <Badge variant="outline" className="flex items-center gap-1 bg-gray-100">
                      <Clock className="h-3 w-3" /> Past booking
                    </Badge>
                  )}
                </div>
                
                <h3 className="font-medium">
                  {booking.properties?.title || "Property"}
                </h3>
                <p className="text-sm text-gray-500">
                  {booking.properties?.location || "Location not available"}
                </p>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-propitious-primary" />
                  <span>
                    {format(new Date(booking.start_date), "PPP")}
                    {booking.start_date !== booking.end_date && (
                      <> - {format(new Date(booking.end_date), "PPP")}</>
                    )}
                  </span>
                </div>
                {booking.tenant && isOwner && (
                  <p className="text-sm text-gray-500">
                    Requested by: {booking.tenant.fullName || "Anonymous"}
                  </p>
                )}
                {booking.notes && (
                  <p className="text-sm italic text-gray-600 mt-2 border-l-2 border-gray-300 pl-3">
                    "{booking.notes}"
                  </p>
                )}
              </div>
              
              <div className="flex flex-col sm:items-end">
                {booking.properties?.price && (
                  <div className="font-medium">
                    ₦{booking.properties.price.toLocaleString()}
                  </div>
                )}
                
                {renderBookingActions(booking)}
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {totalPages > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            
            {Array.from({length: totalPages}, (_, i) => i + 1).map(page => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => setCurrentPage(page)}
                  isActive={page === currentPage}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            
            <PaginationItem>
              <PaginationNext 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
      
      {/* Confirmation Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedBooking?.status === 'pending' 
                ? "Respond to Booking Request" 
                : "Update Booking Status"
              }
            </DialogTitle>
            <DialogDescription>
              {selectedBooking?.status === 'pending'
                ? "Approve or reject this booking request."
                : "Update the status of this booking."
              }
            </DialogDescription>
          </DialogHeader>
          
          {selectedBooking && (
            <div className="space-y-4">
              <div className="border rounded-md p-3 bg-gray-50">
                <p><strong>Property:</strong> {selectedBooking.properties?.title}</p>
                <p><strong>Dates:</strong> {format(new Date(selectedBooking.start_date), "PPP")} 
                  {selectedBooking.start_date !== selectedBooking.end_date && 
                    <> - {format(new Date(selectedBooking.end_date), "PPP")}</>
                  }
                </p>
                {isOwner && <p><strong>Requested by:</strong> {selectedBooking.tenant?.fullName || "Anonymous"}</p>}
              </div>
              
              <div>
                <label htmlFor="notes" className="block text-sm font-medium mb-1">Notes</label>
                <Textarea
                  id="notes"
                  placeholder="Add notes about this booking"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            {selectedBooking?.status === 'pending' && isOwner && (
              <div className="flex gap-3 w-full">
                <Button
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  disabled={actionLoading}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'rejected')}
                  disabled={actionLoading}
                  className="flex-1"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Reject"}
                </Button>
                <Button
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'approved')}
                  disabled={actionLoading}
                  className="flex-1 bg-green-500 hover:bg-green-600"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Approve"}
                </Button>
              </div>
            )}
            {selectedBooking?.status === 'pending' && !isOwner && (
              <div className="flex gap-3 w-full">
                <Button
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  disabled={actionLoading}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                  disabled={actionLoading}
                  className="flex-1"
                >
                  {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Cancel Booking"}
                </Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookingsList;
