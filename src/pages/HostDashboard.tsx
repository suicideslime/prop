
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { fetchHostStats, fetchLatestBookings } from "@/utils/hostUtils";
import DashboardNav from "@/components/DashboardNav";
import { Eye, Star, Home, Calendar, AlertTriangle, Loader2, BarChart } from "lucide-react";
import { format } from "date-fns";

const HostDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscription } = useSubscription();
  const [activeTab, setActiveTab] = useState("overview");

  const { 
    data: stats,
    isLoading: isStatsLoading,
    error: statsError
  } = useQuery({
    queryKey: ["hostStats"],
    queryFn: fetchHostStats
  });

  const {
    data: latestBookings,
    isLoading: isBookingsLoading,
    error: bookingsError
  } = useQuery({
    queryKey: ["latestBookings"],
    queryFn: () => fetchLatestBookings(5)
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block">
        <DashboardNav />
      </aside>
      <main className="flex-1">
        <div className="md:hidden">
          <DashboardNav />
        </div>
        <div className="p-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-bold">Host Dashboard</h1>
              <p className="text-gray-600">Manage your properties and bookings</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              {subscription.features.analytics && (
                <Button 
                  onClick={() => navigate('/analytics')}
                  variant="outline"
                  className="text-propitious-primary border-propitious-primary/30 hover:bg-propitious-primary/10"
                >
                  <BarChart className="h-4 w-4 mr-2" />
                  Analytics Dashboard
                </Button>
              )}
              <Button 
                onClick={() => navigate('/list-property')}
                className="bg-propitious-primary hover:bg-propitious-primary/90"
              >
                + Add Property
              </Button>
            </div>
          </div>

          {isStatsLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-propitious-primary" />
            </div>
          ) : statsError ? (
            <div className="bg-red-50 p-4 rounded-md flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h3 className="font-medium text-red-800">Error loading dashboard data</h3>
                <p className="text-sm text-red-600">
                  {statsError instanceof Error ? statsError.message : "Please try again later"}
                </p>
              </div>
            </div>
          ) : stats?.totalProperties === 0 ? (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Welcome to your Host Dashboard</CardTitle>
                <CardDescription>You haven't listed any properties yet.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Start by adding your first property to begin hosting.</p>
                <Button 
                  onClick={() => navigate('/list-property')}
                  className="bg-propitious-primary hover:bg-propitious-primary/90"
                >
                  List Your Property
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>Properties</CardDescription>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{stats?.totalProperties || 0}</CardTitle>
                      <Home className="h-4 w-4 text-gray-500" />
                    </div>
                  </CardHeader>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>Total Bookings</CardDescription>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{stats?.totalBookings || 0}</CardTitle>
                      <Calendar className="h-4 w-4 text-gray-500" />
                    </div>
                  </CardHeader>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>Property Views</CardDescription>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{stats?.totalViews || 0}</CardTitle>
                      <Eye className="h-4 w-4 text-gray-500" />
                    </div>
                  </CardHeader>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>Average Rating</CardDescription>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{stats?.averageRating || 0}</CardTitle>
                      <Star className="h-4 w-4 text-yellow-500" />
                    </div>
                  </CardHeader>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pending Bookings Card */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Latest Bookings</CardTitle>
                      {stats?.pendingBookings ? (
                        <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                          {stats?.pendingBookings} pending
                        </div>
                      ) : null}
                    </div>
                    <CardDescription>Recent booking requests for your properties</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isBookingsLoading ? (
                      <div className="flex justify-center py-4">
                        <Loader2 className="h-5 w-5 animate-spin text-propitious-primary" />
                      </div>
                    ) : bookingsError ? (
                      <p className="text-sm text-red-500">Failed to load booking data</p>
                    ) : latestBookings && latestBookings.length > 0 ? (
                      <div className="space-y-4">
                        {latestBookings.map((booking, index) => (
                          <div key={booking.id}>
                            {index > 0 && <Separator className="my-4" />}
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                              <div>
                                <h4 className="font-medium">{booking.propertyTitle}</h4>
                                <p className="text-sm text-gray-500">
                                  {format(new Date(booking.startDate), 'MMM dd, yyyy')} - {format(new Date(booking.endDate), 'MMM dd, yyyy')}
                                </p>
                                <p className="text-xs text-gray-500">From {booking.tenantName}</p>
                              </div>
                              <div className="flex items-center">
                                <span className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                        <div className="pt-2">
                          <Button 
                            variant="outline" 
                            onClick={() => navigate('/bookings')}
                            className="w-full text-propitious-primary border-propitious-primary/30 hover:bg-propitious-primary/10"
                          >
                            View All Bookings
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-center py-6 text-gray-500">No bookings yet</p>
                    )}
                  </CardContent>
                </Card>
                
                {/* Tips Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Host Tips</CardTitle>
                    <CardDescription>Improve your hosting experience</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex gap-2">
                        <div className="min-w-4 text-propitious-primary">•</div>
                        <p className="text-sm">Respond to booking requests promptly to improve your response rate</p>
                      </li>
                      <li className="flex gap-2">
                        <div className="min-w-4 text-propitious-primary">•</div>
                        <p className="text-sm">Update your property photos regularly to showcase seasonal changes</p>
                      </li>
                      <li className="flex gap-2">
                        <div className="min-w-4 text-propitious-primary">•</div>
                        <p className="text-sm">Add detailed descriptions to help potential tenants understand your property better</p>
                      </li>
                      <li className="flex gap-2">
                        <div className="min-w-4 text-propitious-primary">•</div>
                        <p className="text-sm">Keep your calendar updated to avoid booking conflicts</p>
                      </li>
                      {subscription.features.analytics && (
                        <li className="flex gap-2">
                          <div className="min-w-4 text-propitious-primary">•</div>
                          <p className="text-sm">
                            <Button
                              variant="link"
                              className="h-auto p-0 text-sm text-propitious-primary"
                              onClick={() => navigate('/analytics')}
                            >
                              Check your analytics dashboard
                            </Button>
                            {' '}for detailed performance metrics
                          </p>
                        </li>
                      )}
                      {!subscription.features.analytics && (
                        <li className="flex gap-2">
                          <div className="min-w-4 text-propitious-primary">•</div>
                          <p className="text-sm">
                            <Button
                              variant="link"
                              className="h-auto p-0 text-sm text-propitious-primary"
                              onClick={() => navigate('/subscriptions')}
                            >
                              Upgrade your subscription
                            </Button>
                            {' '}to access detailed analytics
                          </p>
                        </li>
                      )}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default HostDashboard;
