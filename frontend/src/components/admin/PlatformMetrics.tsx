// import React, { useState, useEffect } from "react";
// import { 
//   Card, 
//   CardContent, 
//   CardHeader, 
//   CardTitle 
// } from "@/components/ui/card";
// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from "@/components/ui/tabs";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   AreaChart,
//   Area
// } from "recharts";
// import { 
//   BarChart4, 
//   LineChart as LineChartIcon, 
//   Activity, 
//   Users,
//   Home,
//   Calendar,
//   WalletCards
// } from "lucide-react";
// import { formatCurrency } from "@/utils/paymentUtils";

// const PlatformMetrics = () => {
//   const [activeTab, setActiveTab] = useState("overview");
//   const [isLoading, setIsLoading] = useState(true);
//   const [stats, setStats] = useState({
//     userCount: 0,
//     propertyCount: 0,
//     bookingCount: 0,
//     totalRevenue: 0,
//     userGrowth: [] as any[],
//     propertyGrowth: [] as any[],
//     revenueByMonth: [] as any[],
//     bookingsByMonth: [] as any[],
//     propertyTypes: [] as any[],
//     userTypes: [] as any[]
//   });

//   // Fetch platform statistics
//   const fetchStats = async () => {
//     setIsLoading(true);
//     try {
//       // In a real implementation, you would fetch actual data from Supabase
//       // This is mock data for demonstration
      
//       // Example queries you would use:
//       /*
//       // Get user count
//       const { count: userCount } = await supabase
//         .from('profiles')
//         .select('*', { count: 'exact', head: true });
        
//       // Get property count
//       const { count: propertyCount } = await supabase
//         .from('properties')
//         .select('*', { count: 'exact', head: true });
        
//       // Get booking count
//       const { count: bookingCount } = await supabase
//         .from('bookings')
//         .select('*', { count: 'exact', head: true });
        
//       // Get revenue sum
//       const { data: transactions } = await supabase
//         .from('transactions')
//         .select('amount')
//         .eq('status', 'completed');
      
//       const totalRevenue = transactions
//         ? transactions.reduce((sum, t) => sum + (t.amount || 0), 0)
//         : 0;
//       */
      
//       // Mock data for demonstration
//       const mockStats = {
//         userCount: 547,
//         propertyCount: 215,
//         bookingCount: 398,
//         totalRevenue: 7895000,
        
//         // Sample data for charts
//         userGrowth: [
//           { month: 'Jan', users: 120 },
//           { month: 'Feb', users: 160 },
//           { month: 'Mar', users: 210 },
//           { month: 'Apr', users: 250 },
//           { month: 'May', users: 310 },
//           { month: 'Jun', users: 390 },
//           { month: 'Jul', users: 450 },
//           { month: 'Aug', users: 510 },
//           { month: 'Sep', users: 547 },
//         ],
        
//         propertyGrowth: [
//           { month: 'Jan', properties: 40 },
//           { month: 'Feb', properties: 65 },
//           { month: 'Mar', properties: 90 },
//           { month: 'Apr', properties: 110 },
//           { month: 'May', properties: 140 },
//           { month: 'Jun', properties: 165 },
//           { month: 'Jul', properties: 185 },
//           { month: 'Aug', properties: 200 },
//           { month: 'Sep', properties: 215 },
//         ],
        
//         revenueByMonth: [
//           { month: 'Jan', revenue: 450000 },
//           { month: 'Feb', revenue: 680000 },
//           { month: 'Mar', revenue: 720000 },
//           { month: 'Apr', revenue: 850000 },
//           { month: 'May', revenue: 920000 },
//           { month: 'Jun', revenue: 1100000 },
//           { month: 'Jul', revenue: 1250000 },
//           { month: 'Aug', revenue: 1350000 },
//           { month: 'Sep', revenue: 575000 },
//         ],
        
//         bookingsByMonth: [
//           { month: 'Jan', bookings: 25 },
//           { month: 'Feb', bookings: 40 },
//           { month: 'Mar', bookings: 48 },
//           { month: 'Apr', bookings: 52 },
//           { month: 'May', bookings: 58 },
//           { month: 'Jun', bookings: 62 },
//           { month: 'Jul', bookings: 68 },
//           { month: 'Aug', bookings: 45 },
//           { month: 'Sep', bookings: 50 },
//         ],
        
//         propertyTypes: [
//           { name: 'Apartment', value: 95 },
//           { name: 'House', value: 70 },
//           { name: 'Studio', value: 30 },
//           { name: 'Shared Room', value: 20 },
//         ],
        
//         userTypes: [
//           { name: 'Renters', value: 382 },
//           { name: 'Homeowners', value: 165 },
//         ],
//       };
      
//       setStats(mockStats);
//     } catch (error) {
//       console.error("Error fetching platform stats:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Load stats when component mounts or active tab changes
//   useEffect(() => {
//     fetchStats();
//   }, []);

//   // Chart colors
//   const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  
//   return (
//     <Card className="w-full">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Activity className="h-5 w-5" />
//           Platform Metrics
//         </CardTitle>
//       </CardHeader>
      
//       <CardContent>
//         {isLoading ? (
//           <div className="flex justify-center py-8">
//             <div className="animate-spin h-8 w-8 border-2 border-primary rounded-full border-t-transparent"></div>
//           </div>
//         ) : (
//           <>
//             {/* Key Metrics Summary */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm font-medium text-muted-foreground mb-1">Total Users</p>
//                       <p className="text-2xl font-bold">{stats.userCount.toLocaleString()}</p>
//                     </div>
//                     <div className="rounded-full p-2 bg-blue-100">
//                       <Users className="h-5 w-5 text-blue-700" />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
              
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm font-medium text-muted-foreground mb-1">Properties</p>
//                       <p className="text-2xl font-bold">{stats.propertyCount.toLocaleString()}</p>
//                     </div>
//                     <div className="rounded-full p-2 bg-green-100">
//                       <Home className="h-5 w-5 text-green-700" />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
              
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm font-medium text-muted-foreground mb-1">Bookings</p>
//                       <p className="text-2xl font-bold">{stats.bookingCount.toLocaleString()}</p>
//                     </div>
//                     <div className="rounded-full p-2 bg-amber-100">
//                       <Calendar className="h-5 w-5 text-amber-700" />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
              
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm font-medium text-muted-foreground mb-1">Revenue</p>
//                       <p className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</p>
//                     </div>
//                     <div className="rounded-full p-2 bg-purple-100">
//                       <WalletCards className="h-5 w-5 text-purple-700" />
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
            
//             {/* Charts */}
//             <Tabs 
//               defaultValue="overview" 
//               value={activeTab}
//               onValueChange={setActiveTab}
//               className="w-full"
//             >
//               <TabsList className="grid grid-cols-3 mb-4 w-full md:w-auto">
//                 <TabsTrigger value="overview" className="flex items-center">
//                   <BarChart4 className="h-4 w-4 mr-2" />
//                   Overview
//                 </TabsTrigger>
//                 <TabsTrigger value="users" className="flex items-center">
//                   <Users className="h-4 w-4 mr-2" />
//                   Users
//                 </TabsTrigger>
//                 <TabsTrigger value="finance" className="flex items-center">
//                   <LineChartIcon className="h-4 w-4 mr-2" />
//                   Finance
//                 </TabsTrigger>
//               </TabsList>
              
//               {/* Overview Tab */}
//               <TabsContent value="overview" className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* User Growth Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">User Growth</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <ResponsiveContainer width="100%" height={300}>
//                         <AreaChart
//                           data={stats.userGrowth}
//                           margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                         >
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip />
//                           <Area 
//                             type="monotone" 
//                             dataKey="users" 
//                             stroke="#8884d8" 
//                             fill="#8884d8" 
//                             fillOpacity={0.3}
//                           />
//                         </AreaChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
                  
//                   {/* Property Growth Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">Property Listings Growth</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <ResponsiveContainer width="100%" height={300}>
//                         <AreaChart
//                           data={stats.propertyGrowth}
//                           margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                         >
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip />
//                           <Area 
//                             type="monotone" 
//                             dataKey="properties" 
//                             stroke="#82ca9d" 
//                             fill="#82ca9d" 
//                             fillOpacity={0.3}
//                           />
//                         </AreaChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* Monthly Revenue Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">Monthly Revenue</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <ResponsiveContainer width="100%" height={300}>
//                         <BarChart
//                           data={stats.revenueByMonth}
//                           margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                         >
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip 
//                             formatter={(value) => [formatCurrency(value as number), "Revenue"]}
//                           />
//                           <Bar 
//                             dataKey="revenue" 
//                             fill="#8884d8" 
//                             radius={[4, 4, 0, 0]} 
//                             name="Revenue"
//                           />
//                         </BarChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
                  
//                   {/* Monthly Bookings Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">Monthly Bookings</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <ResponsiveContainer width="100%" height={300}>
//                         <LineChart
//                           data={stats.bookingsByMonth}
//                           margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                         >
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip />
//                           <Legend />
//                           <Line 
//                             type="monotone" 
//                             dataKey="bookings" 
//                             stroke="#ff7300" 
//                             activeDot={{ r: 8 }} 
//                             name="Bookings"
//                           />
//                         </LineChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </TabsContent>
              
//               {/* Users Tab */}
//               <TabsContent value="users" className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   {/* User Types Pie Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">User Types Distribution</CardTitle>
//                     </CardHeader>
//                     <CardContent className="flex justify-center">
//                       <ResponsiveContainer width="100%" height={300}>
//                         <PieChart>
//                           <Pie
//                             data={stats.userTypes}
//                             cx="50%"
//                             cy="50%"
//                             labelLine={true}
//                             label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                             outerRadius={80}
//                             fill="#8884d8"
//                             dataKey="value"
//                           >
//                             {stats.userTypes.map((entry, index) => (
//                               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                             ))}
//                           </Pie>
//                           <Tooltip
//                             formatter={(value) => [`${value} users`, "Count"]}
//                           />
//                         </PieChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
                  
//                   {/* Property Types Pie Chart */}
//                   <Card>
//                     <CardHeader>
//                       <CardTitle className="text-base font-medium">Property Types Distribution</CardTitle>
//                     </CardHeader>
//                     <CardContent className="flex justify-center">
//                       <ResponsiveContainer width="100%" height={300}>
//                         <PieChart>
//                           <Pie
//                             data={stats.propertyTypes}
//                             cx="50%"
//                             cy="50%"
//                             labelLine={true}
//                             label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                             outerRadius={80}
//                             fill="#8884d8"
//                             dataKey="value"
//                           >
//                             {stats.propertyTypes.map((entry, index) => (
//                               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                             ))}
//                           </Pie>
//                           <Tooltip
//                             formatter={(value) => [`${value} properties`, "Count"]}
//                           />
//                         </PieChart>
//                       </ResponsiveContainer>
//                     </CardContent>
//                   </Card>
//                 </div>
                
//                 {/* Additional user metrics could go here */}
//               </TabsContent>
              
//               {/* Finance Tab */}
//               <TabsContent value="finance" className="space-y-6">
//                 {/* Revenue over time chart */}
//                 <Card>
//                   <CardHeader>
//                     <CardTitle className="text-base font-medium">Revenue Trends</CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <ResponsiveContainer width="100%" height={400}>
//                       <LineChart
//                         data={stats.revenueByMonth}
//                         margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                       >
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="month" />
//                         <YAxis />
//                         <Tooltip 
//                           formatter={(value) => [formatCurrency(value as number), "Revenue"]}
//                         />
//                         <Legend />
//                         <Line 
//                           type="monotone" 
//                           dataKey="revenue" 
//                           stroke="#8884d8" 
//                           activeDot={{ r: 8 }}
//                           strokeWidth={2}
//                           name="Monthly Revenue"
//                         />
//                       </LineChart>
//                     </ResponsiveContainer>
//                   </CardContent>
//                 </Card>
                
//                 {/* Additional financial metrics could go here */}
//               </TabsContent>
//             </Tabs>
//           </>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// export default PlatformMetrics;
