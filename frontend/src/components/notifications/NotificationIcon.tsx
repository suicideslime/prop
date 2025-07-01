
import { 
  MessageCircle, 
  Calendar, 
  CreditCard, 
  Home, 
  Shield, 
  Bell, 
  CalendarCheck, 
  CalendarX,
  LucideIcon,
  MailOpen
} from "lucide-react";
import { NotificationType } from "@/utils/notificationUtils";

interface NotificationIconProps {
  type: NotificationType;
  className?: string;
}

const NotificationIcon = ({ type, className = "" }: NotificationIconProps) => {
  const getIcon = (): LucideIcon => {
    switch (type) {
      case 'message_received':
      case 'message':
        return MessageCircle;
      case 'booking_request':
        return Calendar;
      case 'booking_confirmed':
        return CalendarCheck;
      case 'booking_rejected':
      case 'booking_declined':
        return CalendarX;
      case 'payment_success':
      case 'payment_received':
      case 'payment_confirmed':
        return CreditCard;
      case 'property_inquiry':
        return MailOpen;
      case 'property_verified':
      case 'property_rejected':
      case 'user_verified':
        return Shield;
      case 'system':
      default:
        return Bell;
    }
  };

  const Icon = getIcon();
  
  return <Icon className={className} />;
};

export default NotificationIcon; 
