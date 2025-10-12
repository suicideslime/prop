"use client";

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "@/services/api";

interface Booking {
  id: string;
  title: string;
  location: string;
  status: string;
  total_price: number;
  check_in: string;
  check_out: string;
  image: string;
  property: {
    title: string;
    description: string;
    location: string;
    price_per_night: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    images: string[];
    amenities: string[];
  };
  user: {
    full_name: string;
    email: string;
  };
  payment: {
    amount: number;
    status: string;
    reference: string;
    payment_method: string;
  };
}

export default function BookingDetails() {
  const { id } = useParams(); // get the booking id from /bookings/:id
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_PUBLIC_ENDPOINT}/bookings/${id}`
        ); // Adjust backend URL
        setBooking(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (!booking) return <div className="p-6 text-center">Booking not found</div>;

  return (
    <div className="p-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Images */}
        <div className="space-y-3">
          <img
            src={booking.image}
            alt={booking.title}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
          <div className="grid grid-cols-2 gap-2">
            {booking.property.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Property ${i}`}
                className="w-full h-32 object-cover rounded-md"
              />
            ))}
          </div>
        </div>

        {/* Right: Booking Info */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{booking.property.title}</h1>
          <p className="text-gray-600">{booking.property.description}</p>

          <div className="space-y-1">
            <p>
              <strong>Location:</strong> {booking.location}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`px-2 py-1 rounded ${
                  booking.status === "pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : booking.status === "confirmed"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {booking.status}
              </span>
            </p>
            <p>
              <strong>Check-In:</strong>{" "}
              {new Date(booking.check_in).toLocaleDateString()}
            </p>
            <p>
              <strong>Check-Out:</strong>{" "}
              {new Date(booking.check_out).toLocaleDateString()}
            </p>
            <p>
              <strong>Total Price:</strong> ₦{booking.total_price.toLocaleString()}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-medium mt-4">Host & Guest</h2>
            <p>
              <strong>Guest:</strong> {booking.user.full_name} (
              {booking.user.email})
            </p>
          </div>

          <div>
            <h2 className="text-lg font-medium mt-4">Payment Details</h2>
            <p>
              <strong>Method:</strong> {booking.payment.payment_method}
            </p>
            <p>
              <strong>Reference:</strong> {booking.payment.reference}
            </p>
            <p>
              <strong>Amount:</strong> ₦{booking.payment.amount.toLocaleString()}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`px-2 py-1 rounded ${
                  booking.payment.status === "success"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {booking.payment.status}
              </span>
            </p>
          </div>

          <div>
            <h2 className="text-lg font-medium mt-4">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {booking.property.amenities.map((a, i) => (
                <span
                  key={i}
                  className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
