
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardNav from "@/components/DashboardNav";
import { fetchAnalyticsData } from "@/utils/analyticsUtils";
import AnalyticsChart from "@/components/analytics/AnalyticsChart";
import StatCard from "@/components/analytics/StatCard";
import AnalyticsHeader from "@/components/analytics/AnalyticsHeader";
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign, 
  Home,
  Star,
  Lock,
  BarChart4,
  PieChart,
  Loader2
} from "lucide-react";

const AnalyticsDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [period, setPeriod] = useState("30days");
  const { subscription } = useSubscription();

  const {
    data: analyticsData,
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ["analyticsData", period],
    queryFn: () => fetchAnalyticsData(period),
    enabled: subscription.tier === "premium" || subscription.tier === "enterprise",
  });

  useEffect(() => {
    if (!subscription.features.analytics) {
      toast({
        title: "Subscription Required",
        description: "Analytics dashboard requires a Premium or Enterprise subscription",
        variant: "destructive",
      });
      navigate("/subscriptions");
    }
  }, [subscription, navigate, toast]);

  const handlePeriodChange = (newPeriod: string) => {
    setPeriod(newPeriod);
  };

  const handleRefresh = () => {
    refetch();
  };

  if (!subscription.features.analytics) {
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
            <Card className="text-center p-8">
              <CardHeader>
                <div className="mx-auto bg-amber-100 p-3 rounded-full w-fit">
                  <Lock className="h-8 w-8 text-amber-600" />
                </div>
                <CardTitle className="text-2xl mt-4">Premium Feature</CardTitle>
                <CardDescription className="text-base">
                  The Analytics Dashboard is available for Premium and Enterprise subscribers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-6">
                  Upgrade your subscription to access detailed analytics including property performance,
                  booking statistics, revenue tracking, and more.
                </p>
                <Button
                  onClick={() => navigate("/subscriptions")}
                  className="bg-propitious-primary hover:bg-propitious-primary/90"
                >
                  Upgrade Subscription
                </Button>
              </CardContent>
            </Card>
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
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header with title and period selector */}
          <AnalyticsHeader 
            onPeriodChange={handlePeriodChange}
            onRefresh={handleRefresh}
            isLoading={isLoading}
          />

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-12 w-12 animate-spin text-propitious-primary" />
            </div>
          ) : isError ? (
            <Card className="p-6 text-center">
              <CardHeader>
                <CardTitle className="text-red-600">Error Loading Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  {error instanceof Error 
                    ? error.message 
                    : "Failed to load analytics data. Please try again later."}
                </p>
                <Button 
                  onClick={() => refetch()} 
                  variant="outline" 
                  className="mt-4"
                >
                  Retry
                </Button>
              </CardContent>
            </Card>
          ) : analyticsData && analyticsData.propertyStats.length === 0 ? (
            <Card className="p-6 text-center">
              <CardHeader>
                <CardTitle>No Data Available</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  You don't have any properties or activity to analyze yet.
                </p>
                <Button 
                  onClick={() => navigate("/list-property")} 
                  className="mt-4 bg-propitious-primary hover:bg-propitious-primary/90"
                >
                  List Your First Property
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard
                  title="Total Property Views"
                  value={analyticsData?.viewsData.reduce((sum, item) => sum + item.views, 0) || 0}
                  icon={<Activity className="h-4 w-4" />}
                  description={`Total views across all properties in the selected period`}
                />
                
                <StatCard
                  title="Booking Rate"
                  value={analyticsData?.bookingStats.approved || 0}
                  unit="bookings"
                  icon={<Calendar className="h-4 w-4" />}
                  progress={
                    analyticsData?.bookingStats.total
                      ? (analyticsData?.bookingStats.approved / analyticsData?.bookingStats.total) * 100
                      : 0
                  }
                  description={`${analyticsData?.bookingStats.approved || 0}/${analyticsData?.bookingStats.total || 0} bookings approved`}
                />
                
                <StatCard
                  title="Total Revenue"
                  value={`₦${(analyticsData?.revenueData.reduce((sum, item) => sum + item.amount, 0) || 0).toLocaleString()}`}
                  icon={<DollarSign className="h-4 w-4" />}
                  description="Revenue generated in the selected period"
                />
                
                <StatCard
                  title="Occupancy Rate"
                  value={analyticsData?.occupancyRate || 0}
                  unit="%"
                  icon={<Home className="h-4 w-4" />}
                  progress={analyticsData?.occupancyRate || 0}
                  description="Percentage of days your properties were occupied"
                />
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Views Chart */}
                <AnalyticsChart
                  title="Property Views"
                  description="Trend of property views over time"
                  type="line"
                  data={analyticsData?.viewsData || []}
                  dataKeys={["views"]}
                  colors={["#8B5CF6"]}
                />

                {/* Revenue Chart */}
                <AnalyticsChart
                  title="Revenue"
                  description="Revenue trend over time"
                  type="bar"
                  data={analyticsData?.revenueData || []}
                  dataKeys={["amount"]}
                  colors={["#10B981"]}
                />
              </div>

              {/* Additional Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Property Performance */}
                <AnalyticsChart
                  title="Property Performance"
                  description="Views by property"
                  type="pie"
                  data={analyticsData?.propertyPerformance || []}
                  dataKeys={["value"]}
                />

                {/* Review Distribution */}
                <AnalyticsChart
                  title="Review Distribution"
                  description="Distribution of ratings"
                  type="pie"
                  data={analyticsData?.reviewsDistribution || []}
                  dataKeys={["value"]}
                  colors={["#EF4444", "#F59E0B", "#F59E0B", "#10B981", "#10B981"]}
                />

                {/* Property Stats Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-md font-medium">Property Insights</CardTitle>
                    <CardDescription>Performance metrics by property</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-4">
                      {analyticsData?.propertyStats.map((property) => (
                        <div 
                          key={property.id} 
                          className="bg-gray-50 rounded-md p-3"
                        >
                          <div className="flex justify-between">
                            <h4 className="font-medium truncate" title={property.title}>
                              {property.title.length > 20 ? `${property.title.substring(0, 20)}...` : property.title}
                            </h4>
                            <div className="flex items-center">
                              {property.rating ? (
                                <div className="flex items-center text-yellow-500">
                                  <Star className="h-3.5 w-3.5 fill-current" />
                                  <span className="ml-1 text-xs">{property.rating}</span>
                                </div>
                              ) : (
                                <span className="text-xs text-gray-500">No ratings</span>
                              )}
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                            <div className="flex items-center">
                              <Activity className="h-3.5 w-3.5 text-blue-500 mr-1" />
                              <span>{property.views} views</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-3.5 w-3.5 text-amber-500 mr-1" />
                              <span>{property.bookings} bookings</span>
                            </div>
                            <div className="flex items-center">
                              <DollarSign className="h-3.5 w-3.5 text-green-500 mr-1" />
                              <span>₦{property.revenue.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {analyticsData?.propertyStats.length === 0 && (
                        <p className="text-center py-4 text-gray-500">No property data available</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {subscription.tier === "enterprise" && (
                <Card className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-md font-medium text-indigo-900">
                        Enhanced Enterprise Analytics
                      </CardTitle>
                      <div className="bg-indigo-100 p-1.5 rounded-full">
                        <BarChart4 className="h-5 w-5 text-indigo-600" />
                      </div>
                    </div>
                    <CardDescription className="text-indigo-700">
                      Unlock deeper insights with our advanced enterprise analytics features
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-md p-4 shadow-sm">
                        <div className="flex items-center text-indigo-700 mb-2">
                          <PieChart className="h-4 w-4 mr-2" />
                          <h4 className="font-medium">Market Comparison</h4>
                        </div>
                        <p className="text-sm text-gray-600">
                          Compare your property performance against market averages in your area.
                        </p>
                      </div>
                      
                      <div className="bg-white rounded-md p-4 shadow-sm">
                        <div className="flex items-center text-indigo-700 mb-2">
                          <Users className="h-4 w-4 mr-2" />
                          <h4 className="font-medium">Tenant Demographics</h4>
                        </div>
                        <p className="text-sm text-gray-600">
                          Understand your tenant demographics to optimize your property offerings.
                        </p>
                      </div>
                      
                      <div className="bg-white rounded-md p-4 shadow-sm">
                        <div className="flex items-center text-indigo-700 mb-2">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          <h4 className="font-medium">Predictive Analytics</h4>
                        </div>
                        <p className="text-sm text-gray-600">
                          Get predictions on seasonal demand and pricing optimization.
                        </p>
                      </div>
                      
                      <div className="bg-white rounded-md p-4 shadow-sm">
                        <div className="flex items-center text-indigo-700 mb-2">
                          <Activity className="h-4 w-4 mr-2" />
                          <h4 className="font-medium">Custom Reports</h4>
                        </div>
                        <p className="text-sm text-gray-600">
                          Generate custom reports for tax purposes or business planning.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default AnalyticsDashboard;
