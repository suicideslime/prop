
import { useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { format, formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications } from "@/contexts/NotificationContext";
import { NotificationType, Notification, getNotificationColor } from "@/utils/notificationUtils";
import NotificationIcon from "./NotificationIcon";

const MAX_DROPDOWN_NOTIFICATIONS = 5;

interface NotificationBellProps {
  className?: string;
}

const NotificationBell = ({ className = "" }: NotificationBellProps) => {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markNotificationAsRead, markAllNotificationsAsRead } = useNotifications();
  const navigate = useNavigate();

  // Get recent unread notifications
  const recentNotifications = notifications.slice(0, MAX_DROPDOWN_NOTIFICATIONS);
  
  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    markNotificationAsRead(notification.id);
    
    // Close dropdown
    setOpen(false);
    
    // Navigate to the notification's link if it exists
    if (notification.link) {
      navigate(notification.link);
    }
  };
  
  const handleViewAll = () => {
    setOpen(false);
    navigate("/notifications");
  };
  
  const handleMarkAllAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    markAllNotificationsAsRead();
  };

  const formatNotificationDate = (date: string) => {
    const now = new Date();
    const notificationDate = new Date(date);
    
    // If the notification is from today, show relative time
    if (notificationDate.toDateString() === now.toDateString()) {
      return formatDistanceToNow(notificationDate, { addSuffix: true });
    }
    
    // For older notifications, show the actual date
    return format(notificationDate, "MMM d, h:mm a");
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`relative rounded-full ${className}`}
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 max-h-[500px] overflow-auto" sideOffset={8}>
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs h-7"
              onClick={handleMarkAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </div>
        
        {notifications.length === 0 ? (
          <div className="py-8 text-center">
            <div className="flex justify-center mb-2">
              <Bell className="h-8 w-8 text-gray-300" />
            </div>
            <p className="text-gray-500 text-sm">No notifications yet</p>
          </div>
        ) : (
          <>
            {recentNotifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className={`p-0 focus:bg-gray-50 cursor-pointer ${!notification.is_read ? 'bg-blue-50/80' : ''}`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start p-3 w-full">
                  <div className={`mr-3 mt-0.5 bg-${getNotificationColor(notification.type)}-100 p-2 rounded-full`}>
                    <NotificationIcon type={notification.type} className="h-4 w-4 text-gray-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className={`font-medium text-sm truncate ${!notification.is_read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </p>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                        {formatNotificationDate(notification.created_at)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-0.5">
                      {notification.message}
                    </p>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
            
            {notifications.length > MAX_DROPDOWN_NOTIFICATIONS && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="justify-center py-2 focus:bg-gray-50 cursor-pointer"
                  onClick={handleViewAll}
                >
                  <span className="text-sm text-blue-600 font-medium">
                    View all notifications
                  </span>
                </DropdownMenuItem>
              </>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationBell; 
