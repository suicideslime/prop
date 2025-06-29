import React, { useEffect, useState } from 'react';
import { NotificationPreferences as NotificationPreferencesType, UpdateNotificationPreferencesInput } from '@/types/notification';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

export const NotificationPreferences: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState<NotificationPreferencesType | null>(null);
  const [form, setForm] = useState<UpdateNotificationPreferencesInput>({});

  useEffect(() => {
    const fetchPreferences = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/notifications/preferences', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setPreferences(data.preferences);
          setForm(data.preferences);
        }
      } catch (error) {
        toast({ title: 'Error', description: 'Failed to load notification preferences', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchPreferences();
  }, [toast]);

  const handleToggle = (key: keyof UpdateNotificationPreferencesInput) => {
    setForm((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        toast({ title: 'Success', description: 'Notification preferences updated' });
        setPreferences({ ...preferences, ...form } as NotificationPreferencesType);
      } else {
        toast({ title: 'Error', description: 'Failed to update preferences', variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update preferences', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }
  if (!preferences) {
    return <div className="p-4 text-red-500">Could not load preferences.</div>;
  }

  return (
    <div className="space-y-6 p-4 border rounded-md bg-white">
      <h2 className="text-xl font-semibold mb-2">Notification Preferences</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span>Booking Updates</span>
          <Switch checked={!!form.bookingUpdateNotifications} onCheckedChange={() => handleToggle('bookingUpdateNotifications')} />
        </div>
        <div className="flex items-center justify-between">
          <span>Review Notifications</span>
          <Switch checked={!!form.reviewNotifications} onCheckedChange={() => handleToggle('reviewNotifications')} />
        </div>
        <div className="flex items-center justify-between">
          <span>Price Change Alerts</span>
          <Switch checked={!!form.priceChangeNotifications} onCheckedChange={() => handleToggle('priceChangeNotifications')} />
        </div>
        <div className="flex items-center justify-between">
          <span>New Property Alerts</span>
          <Switch checked={!!form.newPropertyNotifications} onCheckedChange={() => handleToggle('newPropertyNotifications')} />
        </div>
        <div className="flex items-center justify-between">
          <span>Email Notifications</span>
          <Switch checked={!!form.emailNotifications} onCheckedChange={() => handleToggle('emailNotifications')} />
        </div>
        <div className="flex items-center justify-between">
          <span>Push Notifications</span>
          <Switch checked={!!form.pushNotifications} onCheckedChange={() => handleToggle('pushNotifications')} />
        </div>
      </div>
      <Button onClick={handleSave} disabled={saving} className="mt-4">
        {saving ? 'Saving...' : 'Save Preferences'}
      </Button>
    </div>
  );
}; 