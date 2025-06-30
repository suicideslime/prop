export interface NotificationPreferences {
  id?: string;
  userId: string;
  bookingUpdateNotifications: boolean;
  reviewNotifications: boolean;
  priceChangeNotifications: boolean;
  newPropertyNotifications: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UpdateNotificationPreferencesInput {
  bookingUpdateNotifications?: boolean;
  reviewNotifications?: boolean;
  priceChangeNotifications?: boolean;
  newPropertyNotifications?: boolean;
  emailNotifications?: boolean;
  pushNotifications?: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
} 