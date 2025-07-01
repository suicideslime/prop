
import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import { useAuth } from "@/contexts/AuthContext";

import { 
  getUserNotifications, 
  getUnreadNotificationCount,
  markNotificationAsRead, 
  markAllNotificationsAsRead,
  deleteNotification,
  subscribeToNotifications,
  NotificationType
} from "@/utils/notificationUtils";

// Define the Notification type
export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  metadata?: Record<string, any> | null;
  related_id?: string | null;
  link?: string | null;
  is_read: boolean;
  created_at: string;
}

interface NotificationContextProps {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  fetchNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(
  undefined
);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useAuth();
  // Track the subscription to properly clean up
  const [notifSubscription, setNotifSubscription] = useState<any>(null);

  // Load notifications when the user changes
  useEffect(() => {
    if (user) {
      fetchNotifications();
      fetchUnreadCount();
      
      const { subscription } = subscribeToNotifications((notification) => {
        setNotifications(prev => [notification, ...prev]);
        setUnreadCount(prev => prev + 1);
      });
      
      setNotifSubscription(subscription);
      
      return () => {
        // Clean up subscription
        if (notifSubscription) {
          notifSubscription.unsubscribe();
        }
      };
    } else {
      // Clear notifications when user is not logged in
      setNotifications([]);
      setUnreadCount(0);
    }
  }, [user]);
  
  // Fetch notifications from the server
  const fetchNotifications = async () => {
    setLoading(true);
    try {
      if (!user?.id) return;
      
      const fetchedNotifications = await getUserNotifications(user.id);
      setNotifications(fetchedNotifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };
  
  // Fetch unread notification count
  const fetchUnreadCount = async () => {
    try {
      if (!user?.id) return;
      
      const count = await getUnreadNotificationCount(user.id);
      setUnreadCount(count);
    } catch (error) {
      console.error("Error fetching unread count:", error);
    }
  };

  // Mark a notification as read
  const handleMarkAsRead = async (notificationId: string) => {
    try {
      const success = await markNotificationAsRead(notificationId);
      
      if (success) {
        // Update local state
        setNotifications(prev => 
          prev.map(notification => 
            notification.id === notificationId 
              ? { ...notification, is_read: true } 
              : notification
          )
        );
        
        // Update unread count
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };
  
  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    try {
      if (!user?.id) return;
      
      const success = await markAllNotificationsAsRead(user.id);
      
      if (success) {
        // Update local state
        setNotifications(prev => 
          prev.map(notification => ({ ...notification, is_read: true }))
        );
        
        // Set unread count to 0
        setUnreadCount(0);
      }
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  // Delete a notification
  const handleDeleteNotification = async (notificationId: string) => {
    try {
      const success = await deleteNotification(notificationId);
      
      if (success) {
        // Update local state
        setNotifications(prev => 
          prev.filter(notification => notification.id !== notificationId)
        );
      }
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  const value: NotificationContextProps = {
    notifications,
    unreadCount,
    loading,
    markNotificationAsRead: handleMarkAsRead,
    markAllNotificationsAsRead: handleMarkAllAsRead,
    deleteNotification: handleDeleteNotification,
    fetchNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
};
