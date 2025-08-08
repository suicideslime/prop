"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import axios from "axios";
import { api } from "@/services/api";
import Loading from "@/components/loading/loadingBooking";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user?.id) return;

    axios
      .get(`${process.env.NEXT_PUBLIC_ENDPOINT}/bookings`, {
        params: { user_id: user.id },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setBookings(res.data.data);
        setSelectedBooking(res.data.data[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching bookings:", err);
        setLoading(false);
      });
  }, [user]);
  console.log(bookings);
  const handleDelete = async (id: string) => {
    try {
      console.log(id);
      const response = await api.delete(`/bookings/${id}`);
      if (response.data.success) {
        setBookings(bookings.filter((booking) => booking.id !== id));
      } else {
        setError("Failed to delete property");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete property");
    }
  };

  if (loading) return <Loading />;
  console.log(selectedBooking.checkIn);

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
              <p className="mt-2 text-gray-600">
                You currently have no bookings. Explore properties and make your
                first booking.
              </p>
            </div>
            <button
              onClick={() => router.push("/home/properties")}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Browse Properties
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedBooking && (
          <div className="bg-white rounded-xl shadow p-6 mb-8 max-w-xl mx-auto">
            <h2 className="text-lg font-semibold mb-2 text-center">
              Booking Summary
            </h2>
            <div className="flex flex-col gap-1 items-center">
              <span className="text-base font-medium text-gray-900">
                Property: {selectedBooking.title}
              </span>
              <span className="text-gray-500 text-sm">
                Booked on:{" "}
                {new Date(selectedBooking.check_in).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                )}
              </span>
            </div>
          </div>
        )}

        <h1 className="text-2xl font-bold mb-6 text-center">My Bookings</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              onClick={() => setSelectedBooking(booking)}
              className={`bg-white shadow-lg rounded-2xl overflow-hidden transition-all duration-200 flex flex-col h-full cursor-pointer
                ${
                  selectedBooking?.id === booking.id
                    ? "border-4 border-indigo-500 bg-indigo-50 scale-105 shadow-2xl"
                    : "border border-transparent"
                }
              `}
            >
              <div className="relative h-64 w-full">
                <Image
                  src={booking.image} // or a remote URL
                  alt="Sample image"
                  fill
                  className=" absolute  object-center inset-0 w-full h-full   rounded-lg center"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {booking.title}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full transition-colors duration-200 ${
                        booking.status === "Booked"
                          ? "bg-green-100 text-green-800"
                          : booking.status === "cancelled"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    {booking.location}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500">Check-in</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        {new Date(booking.check_in).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Check-out</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        {new Date(booking.check_out).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Guests</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        {booking.guests}{" "}
                        {booking.guests === 1 ? "guest" : "guests"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total</p>
                      <p className="mt-1 text-sm font-medium text-gray-900">
                        ${booking.total_price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                  <button
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition"
                    onClick={() => handleDelete(booking.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition"
                    onClick={() => {
                      router.push(`/home/bookings/${booking.id}`);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
