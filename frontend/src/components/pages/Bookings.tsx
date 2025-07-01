import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import BookingsList from "frontend/src/components/property/BookingsList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, CalendarRange, Calendar, ChevronDown, Filter, List } from "lucide-react";
import { getUpcomingBookings, BookingWithDetails } from "@/utils/bookingUtils";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Bookings = () => {
  const [activeTab, setActiveTab] = useState("my-bookings");
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<string>("newest");
  const [upcomingBookings, setUpcomingBookings] = useState<BookingWithDetails[]>([]);
  const [isLoadingCalendar, setIsLoadingCalendar] = useState(false);
  const [calendarView, setCalendarView] = useState(false);
  const [calendarRange, setCalendarRange] = useState<"week" | "month">("month");
  const { toast } = useToast();

  useEffect(() => {
    if (calendarView) {
      fetchUpcomingBookings();
    }
  }, [calendarView, calendarRange]);

  const fetchUpcomingBookings = async () => {
    try {
      setIsLoadingCalendar(true);
      // Get bookings for next 30 days (or 7 for weekly view)
      const days = calendarRange === "week" ? 7 : 30;
      const bookings = await getUpcomingBookings(days);
      setUpcomingBookings(bookings);
    } catch (error) {
      console.error("Failed to fetch calendar bookings:", error);
      toast({
        title: "Error",
        description: "Could not load upcoming bookings",
        variant: "destructive",
      });
    } finally {
      setIsLoadingCalendar(false);
    }
  };

  const syncCalendar = async () => {
    toast({
      title: "Calendar Sync",
      description: "Syncing your bookings calendar...",
    });
    
    await fetchUpcomingBookings();
    
    toast({
      title: "Calendar Synced",
      description: "Your bookings calendar is now up to date",
    });
  };
  
  const renderCalendarView = () => {
    if (isLoadingCalendar) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
            <p>Loading calendar events...</p>
          </div>
        </div>
      );
    }
    
    if (upcomingBookings.length === 0) {
      return (
        <div className="text-center py-12">
          <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-3" />
          <h3 className="text-lg font-medium mb-1">No upcoming bookings</h3>
          <p className="text-gray-500">
            You don't have any upcoming bookings in the next {calendarRange === "week" ? "7" : "30"} days.
          </p>
          <Button variant="outline" className="mt-4" onClick={fetchUpcomingBookings}>
            Refresh Calendar
          </Button>
        </div>
      );
    }
    
    // Simplified calendar view - in a real app this would be a proper calendar component
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-medium">
            Upcoming Bookings - Next {calendarRange === "week" ? "7" : "30"} days
          </h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-1" />
                {calendarRange === "week" ? "Weekly View" : "Monthly View"}
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setCalendarRange("week")}>
                Weekly View
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCalendarRange("month")}>
                Monthly View
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {upcomingBookings.map(booking => (
          <Card key={booking.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="bg-primary/10 rounded-full p-3 mr-4">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-grow">
                <h4 className="font-medium">{booking.properties?.title}</h4>
                <p className="text-sm text-gray-500">
                  {new Date(booking.start_date).toLocaleDateString()}
                  {booking.start_date !== booking.end_date && (
                    <> - {new Date(booking.end_date).toLocaleDateString()}</>
                  )}
                </p>
              </div>
              <div className="flex items-center">
                {activeTab === "property-requests" && booking.tenant && (
                  <span className="text-sm text-gray-500 mr-3">
                    {booking.tenant.fullName}
                  </span>
                )}
                {booking.status === 'pending' && (
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                    Pending
                  </span>
                )}
                {booking.status === 'approved' && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    Approved
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Bookings</h1>
          <p className="text-gray-600">Manage property viewings and bookings</p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <Button 
            variant="outline"
            className="flex items-center gap-2"
            onClick={syncCalendar}
          >
            <CalendarRange className="h-4 w-4" />
            <span>Sync Calendar</span>
          </Button>
        </div>
      </div>
      
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="border-b px-6 py-3">
            <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 md:grid-cols-2 bg-gray-100">
              <TabsTrigger value="my-bookings" className="data-[state=active]:bg-white">
                My Bookings
              </TabsTrigger>
              <TabsTrigger value="property-requests" className="data-[state=active]:bg-white">
                Property Requests
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div className="p-6">
            <Card className="mb-6 border-0 shadow-none">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search property or tenant..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={sortOrder} onValueChange={setSortOrder}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="oldest">Oldest First</SelectItem>
                        <SelectItem value="upcoming">Upcoming First</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Tabs defaultValue="list" className="mb-6">
              <TabsList className="w-auto">
                <TabsTrigger value="list" onClick={() => setCalendarView(false)}>
                  <List className="h-4 w-4 mr-2" /> List View
                </TabsTrigger>
                <TabsTrigger value="calendar" onClick={() => setCalendarView(true)}>
                  <Calendar className="h-4 w-4 mr-2" /> Calendar View
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="list" className="pt-4">
                {activeTab === "my-bookings" ? (
                  <BookingsList 
                    isOwner={false} 
                    statusFilter={statusFilter}
                    searchTerm={searchTerm}
                    sortOrder={sortOrder}
                  />
                ) : (
                  <BookingsList 
                    isOwner={true} 
                    statusFilter={statusFilter}
                    searchTerm={searchTerm}
                    sortOrder={sortOrder}
                  />
                )}
              </TabsContent>
              
              <TabsContent value="calendar" className="pt-4">
                {renderCalendarView()}
              </TabsContent>
            </Tabs>
            
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default Bookings;
