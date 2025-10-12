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
  amenities: string[];
  created_at: string;
  updated_at: string;
}

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_PUBLIC_ENDPOINT}/admin/bookings/${id}`
        );
        setBooking(res.data.data);
        console.log(res.data.data);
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
        {/* Left: Image */}
        <div className="space-y-3">
          <img
            src={booking.image}
            alt={booking.title}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        </div>

        {/* Right: Booking Info */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{booking.title}</h1>
          <p className="text-gray-600">
            <strong>Location:</strong> {booking.location}
          </p>

          <div className="space-y-1">
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`px-2 py-1 rounded ${booking.status === "pending"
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
              <strong>Total Price:</strong> ₦
              {booking.total_price.toLocaleString()}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-medium mt-4">Amenities</h2>
            {booking.amenities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {booking.amenities.map((a, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700"
                  >
                    {a}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No amenities listed.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
