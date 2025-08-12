'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import Loading from '@/components/loading/loadingBooking';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'react-toastify';

interface Booking {
  title: string;
  check_in: string;
  check_out: string;
  total_price: number;
  status?: string;
  payment_status?: string;
}

export default function BookingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchBooking = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setBooking(res.data.data);
      } catch (err) {
        setError('Failed to load booking details.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('Booking deleted successfully.');
      router.push('/home/bookings');
    } catch (err) {
      toast.error('Failed to delete booking.');
    }
  };

  const handlePaymentConfirmation = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/payment-confirm`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('Payment marked as confirmed.');
    } catch (err) {
      toast.error('Failed to confirm payment.');
    }
  };

  const handleBookingSuccess = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/mark-as-booked`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('Booking confirmed successfully.');
    } catch (err) {
      toast.error('Failed to mark booking as successful.');
    }
  };

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;
  if (!booking) return null;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{booking.title}</h1>
        <div className="flex gap-2">
          {booking.status && (
            <Badge variant="outline" className="capitalize">{booking.status}</Badge>
          )}
          {booking.payment_status && (
            <Badge variant={booking.payment_status === 'paid' ? 'success' : 'destructive'}>
              {booking.payment_status}
            </Badge>
          )}
        </div>
      </div>

      <Separator />

      {/* Booking Details */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-6">
        <p><strong>Check In:</strong> {new Date(booking.check_in).toLocaleDateString()}</p>
        <p><strong>Check Out:</strong> {new Date(booking.check_out).toLocaleDateString()}</p>
        <p><strong>Total Price:</strong> ${booking.total_price.toLocaleString()}</p>
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <Button onClick={handlePaymentConfirmation} className="flex items-center gap-2">
          💳 Confirm Payment
        </Button>
        <Button onClick={handleBookingSuccess} className="flex items-center gap-2">
          🏠 Mark as Booked
        </Button>
        <Button variant="destructive" onClick={handleDelete} className="flex items-center gap-2">
          🗑️ Delete Booking
        </Button>
      </div>
    </div>
  );
}
