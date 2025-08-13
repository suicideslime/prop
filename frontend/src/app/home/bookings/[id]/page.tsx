'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/seperator';
import { toast } from 'react-toastify';
import { useAuth } from '@/hooks/useAuth';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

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
  const { user } = useAuth();

  useEffect(() => {
    if (!id) return;

    const fetchBooking = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/getBooking/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );
        setBooking(res.data.data[0]);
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
      await axios.delete(
        `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      toast.success('Booking deleted successfully.');
      router.push('/home/bookings');
    } catch (err) {
      toast.error('Failed to delete booking.');
    }
  };

  const handlePaymentConfirmation = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/payment-confirm`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      toast.success('Payment marked as confirmed.');
    } catch (err) {
      toast.error('Failed to confirm payment.');
    }
  };

  const handleBookingSuccess = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/mark-as-booked`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      toast.success('Booking confirmed successfully.');
    } catch (err) {
      toast.error('Failed to mark booking as successful.');
    }
  };

  if (error)
    return <p className="text-red-500 text-center mt-6">{error}</p>;

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        {loading ? (
          <>
            <Skeleton width={200} height={28} />
            <div className="flex gap-2">
              <Skeleton width={70} height={28} />
              <Skeleton width={90} height={28} />
            </div>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold">{booking?.title}</h1>
            <div className="flex gap-2">
              {booking?.status && (
                <Badge variant="outline" className="capitalize">
                  {booking.status}
                </Badge>
              )}
              {booking?.payment_status && (
                <Badge
                  variant={
                    booking.payment_status === 'completed'
                      ? 'secondary'
                      : 'destructive'
                  }
                >
                  {booking.payment_status}
                </Badge>
              )}
            </div>
          </>
        )}
      </div>

      <Separator />

      {/* Booking Details */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-6">
        {loading ? (
          <>
            <Skeleton width={150} height={20} />
            <Skeleton width={150} height={20} />
            <Skeleton width={100} height={20} />
          </>
        ) : (
          <>
            <p>
              <strong>Check In:</strong>{' '}
              {new Date(booking!.check_in).toLocaleDateString()}
            </p>
            <p>
              <strong>Check Out:</strong>{' '}
              {new Date(booking!.check_out).toLocaleDateString()}
            </p>
            <p>
              <strong>Total Price:</strong> $
              {booking!.total_price?.toLocaleString()}
            </p>
          </>
        )}
      </div>

      <Separator />

      {/* Actions */}
      {loading ? (
        <Skeleton width={160} height={40} />
      ) : (
        <div className="flex flex-wrap gap-4">
          <Button
            onClick={handlePaymentConfirmation}
            className="flex items-center gap-2"
          >
            💳 Release Payment
          </Button>
          {/* Uncomment if you want these active */}
          {/* 
          <Button onClick={handleBookingSuccess} className="flex items-center gap-2">
            🏠 Mark as Booked
          </Button>
          <Button variant="destructive" onClick={handleDelete} className="flex items-center gap-2">
            🗑️ Delete Booking
          </Button> 
          */}
        </div>
      )}
    </div>
  );
}
