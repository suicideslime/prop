import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { 
  LayoutDashboard, 
  Shield, 
  Users, 
  Home, 
  MessageCircle,
  AlertCircle,
  Settings,
  Activity
} from 'lucide-react';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import PropertyVerificationAdmin from '@/components/admin/PropertyVerificationAdmin';
import UserManagement from '@/components/admin/UserManagement';
import DisputeResolution from '@/components/admin/DisputeResolution';
import PlatformMetrics from '@/components/admin/PlatformMetrics';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';

// Define the tabs for the admin dashboard
const ADMIN_TABS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: <LayoutDashboard className="h-4 w-4 mr-2" />,
  },
  {
    id: 'properties',
    label: 'Properties',
    icon: <Home className="h-4 w-4 mr-2" />,
  },
  {
    id: 'users',
    label: 'Users',
    icon: <Users className="h-4 w-4 mr-2" />,
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: <MessageCircle className="h-4 w-4 mr-2" />,
  },
  {
    id: 'disputes',
    label: 'Disputes',
    icon: <AlertCircle className="h-4 w-4 mr-2" />,
  },
  {
    id: 'metrics',
    label: 'Metrics',
    icon: <Activity className="h-4 w-4 mr-2" />,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings className="h-4 w-4 mr-2" />,
  },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user, userRoles } = useAuth();
  const [stats, setStats] = useState<any>({ users: 0, properties: 0, bookings: 0, revenue: 0 });

  // Check if user is admin
  const isAdmin = userRoles?.includes('admin') || false;

  // Redirect if not admin
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  // Fetch platform stats for overview
  useEffect(() => {
    async function fetchStats() {
      // TODO: Replace with backend API calls
      setStats({
        users: 0,
        properties: 0,
        bookings: 0,
        revenue: 0,
      });
    }
    fetchStats();
  }, []);

  return (
    <div className="container mx-auto py-6 space-y-6">
      <Helmet>
        <title>Admin Dashboard | Propitious</title>
      </Helmet>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold flex items-center">
          <Shield className="h-6 w-6 mr-2" />
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage properties, users, and platform settings
        </p>
      </div>

      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {ADMIN_TABS.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="flex items-center"
            >
              {tab.icon}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <h2 className="text-xl font-semibold">Platform Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-6 text-center"><div className="text-2xl font-bold">{stats.users}</div><div className="text-muted-foreground">Users</div></Card>
            <Card className="p-6 text-center"><div className="text-2xl font-bold">{stats.properties}</div><div className="text-muted-foreground">Properties</div></Card>
            <Card className="p-6 text-center"><div className="text-2xl font-bold">{stats.bookings}</div><div className="text-muted-foreground">Bookings</div></Card>
            <Card className="p-6 text-center"><div className="text-2xl font-bold">₦{stats.revenue.toLocaleString()}</div><div className="text-muted-foreground">Revenue</div></Card>
          </div>
          
          {/* Add platform metrics component to overview */}
          <PlatformMetrics />
        </TabsContent>

        <TabsContent value="properties" className="space-y-4">
          <h2 className="text-xl font-semibold">Property Management</h2>
          <PropertyVerificationAdmin />
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <h2 className="text-xl font-semibold">User Management</h2>
          <UserManagement />
        </TabsContent>

        <TabsContent value="messages" className="space-y-4">
          <h2 className="text-xl font-semibold">Message Management</h2>
          <Card className="p-6">
            <p className="text-muted-foreground">
              System message management features will appear here.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="disputes" className="space-y-4">
          <h2 className="text-xl font-semibold">Dispute Resolution</h2>
          <DisputeResolution />
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <h2 className="text-xl font-semibold">Platform Metrics</h2>
          <PlatformMetrics />
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <h2 className="text-xl font-semibold">Platform Settings</h2>
          <Card className="p-6">
            <p className="text-muted-foreground">
              Global platform settings will appear here.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
