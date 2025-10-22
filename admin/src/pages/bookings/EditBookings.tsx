"use client";

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";
import { toast } from "react-toastify";
import { ChevronLeft, Calendar, User, Home, DollarSign } from "lucide-react";
import { useSidebar } from "@/context/sideBarContext";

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

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Form skeleton
const FormSkeleton = () => (
  <div className="space-y-6">
    {/* Image skeleton */}
    <Skeleton className="w-full h-64 rounded-lg" />

    {/* Fields skeleton */}
    {[...Array(5)].map((_, i) => (
      <div key={i}>
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="w-full h-10 rounded-md" />
      </div>
    ))}

    {/* Buttons skeleton */}
    <div className="flex justify-end gap-3 pt-4">
      <Skeleton className="h-10 w-24 rounded-md" />
      <Skeleton className="h-10 w-32 rounded-md" />
    </div>
  </div>
);

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
  const statusStyles = {
    PENDING: "bg-yellow-100 text-yellow-800 border border-yellow-300",
    CONFIRMED: "bg-blue-100 text-blue-800 border border-blue-300",
    CANCELLED: "bg-red-100 text-red-800 border border-red-300",
    COMPLETED: "bg-green-100 text-green-800 border border-green-300",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[status] || 'bg-gray-100'}`}>
      {status}
    </span>
  );
};

export default function EditBookingPage() {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();
  const {isCollapsedDesktop}= useSidebar()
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
      toast.success("Booking status updated successfully!");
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

  const booking = data?.data;

  return (
    <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="w-full">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-lg transition-colors"
            title="Go back"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Booking</h1>
            <p className="text-gray-600 mt-1">Manage booking status and details</p>
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <FormSkeleton />
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Property Image */}
            {booking?.image && (
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={booking.image}
                  alt={booking.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Booking Info Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Property */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Home className="w-4 h-4" />
                    Property
                  </label>
                  <input
                    type="text"
                    value={booking?.title ?? ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Guest ID */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Guest ID
                  </label>
                  <input
                    type="text"
                    value={booking?.user_id ?? ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Check In */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Check In
                  </label>
                  <input
                    type="text"
                    value={booking?.check_in ? new Date(booking.check_in).toLocaleString() : ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Check Out */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Check Out
                  </label>
                  <input
                    type="text"
                    value={booking?.check_out ? new Date(booking.check_out).toLocaleString() : ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={booking?.location ?? ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                  />
                </div>

                {/* Total Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Total Price
                  </label>
                  <input
                    type="text"
                    value={booking?.total_price ? `₦${booking.total_price.toLocaleString()}` : ""}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-semibold cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 pt-6" />

              {/* Current Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Current Status</label>
                <div className="flex items-center gap-3">
                  <StatusBadge status={booking?.status.toUpperCase() || "UNKNOWN"} />
                  <span className="text-sm text-gray-600">ID: {booking?.id}</span>
                </div>
              </div>

              {/* Status Select */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Update Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-gray-900 font-medium"
                >
                  <option value="">Select a status...</option>
                  {BOOKING_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isMutating || !status}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isMutating ? "Updating..." : "Update Status"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}