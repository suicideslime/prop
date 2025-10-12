"use client";

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";
import { toast } from "react-toastify";

interface BookingResponse {
  success: boolean;
  data: {
    id: string;
    title: string;
    user_id: string;
    status: string;
    check_in: string;
    check_out: string;
    location: string;
    image: string;
    total_price: number;
  };
}

const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;

export default function EditBookingPage() {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [status, setStatus] = useState<string>("");

  // Fetch booking details
  const { data, isLoading } = useQuery<BookingResponse>({
    queryKey: ["booking", id],
    queryFn: async () => {
      const res = await api.get(`/admin/bookings/${id}`);
      return res.data as BookingResponse;
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.data?.status) setStatus(data.data.status.toUpperCase());
  }, [data]);

  // Mutation to update status
  const { mutate, isLoading: isMutating } = useMutation({
    mutationFn: async (newStatus: string) => {
      const res = await api.patch(`/admin/bookings/${id}`, { status: newStatus });
      return res.data;
    },
    onSuccess: () => {
      if (id) queryClient.invalidateQueries({ queryKey: ["booking", id] });
      navigate("/bookings");
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to update booking status.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!status) return;
    mutate(status.toLowerCase());
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading booking details...
      </div>
    );
  }

  const booking = data?.data;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-6 bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Booking Status</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Booking Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Property</label>
            <input
              type="text"
              value={booking?.title ?? ""}
              disabled
              className="w-full mt-1 border border-gray-300 rounded-md p-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Guest id</label>
            <input
              type="text"
              value={booking?.user_id ?? ""}
              disabled
              className="w-full mt-1 border border-gray-300 rounded-md p-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Check In</label>
            <input
              type="text"
              value={booking?.check_in ? new Date(booking.check_in).toLocaleString() : ""}
              disabled
              className="w-full mt-1 border border-gray-300 rounded-md p-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Check Out</label>
            <input
              type="text"
              value={booking?.check_out ? new Date(booking.check_out).toLocaleString() : ""}
              disabled
              className="w-full mt-1 border border-gray-300 rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Status Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-md p-2"
            >
              {BOOKING_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isMutating}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              {isMutating ? "Updating..." : "Update Status"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
