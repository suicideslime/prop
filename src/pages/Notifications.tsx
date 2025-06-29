
import { useEffect, useState } from "react";
import DashboardNav from "@/components/DashboardNav";
import NotificationList from "@/components/notifications/NotificationList";
import { useNotifications } from "@/contexts/NotificationContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Volume2, VolumeX } from "lucide-react";

const Notifications = () => {
  const { fetchNotifications } = useNotifications();
  const [playSound, setPlaySound] = useState(false);

  // Fetch notifications on page load
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block">
        <DashboardNav />
      </aside>
      <main className="flex-1">
        <div className="md:hidden">
          <DashboardNav />
        </div>
        <div className="p-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Notifications</h1>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                {playSound ? (
                  <Volume2 className="h-4 w-4 text-gray-500" />
                ) : (
                  <VolumeX className="h-4 w-4 text-gray-500" />
                )}
                <Label htmlFor="notification-sound" className="text-sm">
                  {playSound ? "Sound on" : "Sound off"}
                </Label>
                <Switch
                  id="notification-sound"
                  checked={playSound}
                  onCheckedChange={setPlaySound}
                />
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 mb-6">
            View and manage your notifications for messages, bookings, payments, and property activity.
          </p>
          
          <NotificationList />
        </div>
      </main>
    </div>
  );
};

export default Notifications;
