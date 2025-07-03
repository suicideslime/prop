
import { useState } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Bell, Trash2, CheckCircle } from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useNotifications } from "@/contexts/NotificationContext";
import { NotificationType, Notification } from "@/utils/notificationUtils";
import NotificationIcon from "./NotificationIcon";

interface NotificationListProps {
  className?: string;
}

const NotificationList = ({ className = "" }: NotificationListProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [notificationToDelete, setNotificationToDelete] = useState<string | null>(null);
  const { 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead, 
    deleteNotification, 
    loading 
  } = useNotifications();
  const navigate = useNavigate();
  
  // Filter notifications based on active tab
  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === "all") return true;
    if (activeTab === "unread") return !notification.is_read;
    if (activeTab === "messages") return notification.type === "message_received";
    if (activeTab === "bookings") return ["booking_request", "booking_confirmed", "booking_rejected"].includes(notification.type);
    if (activeTab === "payments") return ["payment_success", "payment_confirmed"].includes(notification.type);
    if (activeTab === "properties") return ["property_inquiry", "property_verified", "property_rejected"].includes(notification.type);
    return true;
  });
  
  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    markNotificationAsRead(notification.id);
    
    // Navigate to the notification's link if it exists
    if (notification.link) {
      navigate(notification.link);
    }
  };
  
  const handleDeleteNotification = () => {
    if (!notificationToDelete) return;
    
    deleteNotification(notificationToDelete);
    setNotificationToDelete(null);
  };
  
  const getNotificationTypeText = (type: NotificationType): string => {
    switch (type) {
      case 'message_received':
        return 'Message';
      case 'booking_request':
        return 'Booking Request';
      case 'booking_confirmed':
        return 'Booking Confirmed';
      case 'booking_rejected':
        return 'Booking Declined';
      case 'payment_success':
        return 'Payment Received';
      case 'payment_confirmed':
        return 'Payment Confirmed';
      case 'property_inquiry':
        return 'Property Inquiry';
      case 'property_verified':
        return 'Property Verified';
      case 'property_rejected':
        return 'Property Verification Failed';
      case 'user_verified':
        return 'User Verified';
      case 'dispute_update':
        return 'Dispute Update';
      case 'system':
      default:
        return 'System Notification';
    }
  };
  
  const formatNotificationDate = (date: string) => {
    return format(new Date(date), "MMMM d, yyyy 'at' h:mm a");
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-pulse space-y-4 w-full max-w-3xl">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-12 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        
        <div className="space-x-2">
          {notifications.some(n => !n.is_read) && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => markAllNotificationsAsRead()}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark all as read
            </Button>
          )}
        </div>
      </div>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 md:grid-cols-6 mb-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="properties">Properties</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Bell className="h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-700">No notifications</h3>
                <p className="text-gray-500 mt-1">
                  {activeTab === "all" 
                    ? "You don't have any notifications yet"
                    : `You don't have any ${activeTab} notifications`}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`cursor-pointer hover:shadow-md transition-shadow ${!notification.is_read ? 'border-l-4 border-l-blue-500' : ''}`}
              >
                <CardHeader className="pb-2" onClick={() => handleNotificationClick(notification)}>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-full mr-3 bg-gray-100`}>
                        <NotificationIcon type={notification.type} className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{notification.title}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {getNotificationTypeText(notification.type)} • {formatNotificationDate(notification.created_at)}
                        </CardDescription>
                      </div>
                    </div>
                    
                    <AlertDialog open={notificationToDelete === notification.id} onOpenChange={(open) => !open && setNotificationToDelete(null)}>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full opacity-50 hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            setNotificationToDelete(notification.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Notification</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this notification?
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={handleDeleteNotification}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardHeader>
                <CardContent onClick={() => handleNotificationClick(notification)}>
                  <p className="text-sm text-gray-600">{notification.message}</p>
                </CardContent>
                <CardFooter className="pt-0 border-t">
                  <div className="w-full flex justify-between items-center text-xs">
                    <span className="text-gray-500">
                      {!notification.is_read ? 'Unread' : 'Read'}
                    </span>
                    {notification.link && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-blue-600 hover:text-blue-700"
                      >
                        View details
                      </Button>
                    )}
                  </div>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotificationList; 
