'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import Loading from '@/components/loading/loadingBooking';
import { Button } from '@/components/ui/button';

export default function BookingDetailsPage() {
  const { id } = useParams(); // booking ID
  const router = useRouter();
  const [booking, setBooking] = useState(null);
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
      router.push('/home/bookings');
    } catch (err) {
      setError('Failed to delete booking.');
    }
  };

  const handlePaymentConfirmation = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/payment-confirm`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      alert('Payment marked as confirmed!');
    } catch (err) {
      setError('Failed to confirm payment.');
    }
  };

  const handleBookingSuccess = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings/${id}/mark-as-booked`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      alert('Booking confirmed as successful!');
    } catch (err) {
      setError('Failed to mark booking as successful.');
    }
  };

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!booking) return null;

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h1 className="text-xl font-bold mb-4">Booking Details</h1>

      <p><strong>Title:</strong> {booking.title}</p>
      <p><strong>Check In:</strong> {new Date(booking.check_in).toLocaleDateString()}</p>
      <p><strong>Check Out:</strong> {new Date(booking.check_out).toLocaleDateString()}</p>
      <p><strong>Total:</strong> ${booking.total_price.toLocaleString()}</p>

      <div className="mt-6 flex flex-col gap-3">
        <Button onClick={handlePaymentConfirmation}>💳 Confirm Payment</Button>
        <Button onClick={handleBookingSuccess}>🏠 Mark as Booked</Button>
        <Button variant="destructive" onClick={handleDelete}>🗑️ Delete Booking</Button>
      </div>
    </div>
  );
}
