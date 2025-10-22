"use client";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "@/services/api";
import { ChevronLeft, MapPin, Calendar, DollarSign, Sparkles } from "lucide-react";
import { useSidebar } from "@/context/sideBarContext";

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

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Details skeleton
const BookingDetailsSkeleton = () => (
  <div className="grid md:grid-cols-2 gap-8">
    {/* Left: Image */}
    <div className="space-y-4">
      <Skeleton className="w-full h-80 rounded-xl" />
    </div>

    {/* Right: Info */}
    <div className="space-y-6">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-48" />

      <div className="space-y-3 pt-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>

      <div className="space-y-3 pt-4">
        <Skeleton className="h-6 w-32" />
        <div className="flex flex-wrap gap-2">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-800 border border-yellow-300",
    confirmed: "bg-green-100 text-green-800 border border-green-300",
    completed: "bg-blue-100 text-blue-800 border border-blue-300",
    cancelled: "bg-red-100 text-red-800 border border-red-300",
  };

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold inline-block ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Info card component
const InfoCard = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
    <div className="p-2 bg-white rounded-lg">
      <Icon className="w-5 h-5 text-indigo-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm text-gray-600 font-medium">{label}</p>
      <p className="text-lg font-semibold text-gray-900 mt-1">{value}</p>
    </div>
  </div>
);

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const {isCollapsedDesktop} = useSidebar()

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

  if (loading) {
    return (
      <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[210vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 p-2 hover:bg-white rounded-lg transition-colors mb-8"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
            <span className="text-gray-700 font-medium">Back</span>
          </button>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <BookingDetailsSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
       <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[210vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <p className="text-xl font-semibold text-gray-900 mb-2">Booking Not Found</p>
          <p className="text-gray-600 mb-6">The booking you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const checkInDate = new Date(booking.check_in).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const checkOutDate = new Date(booking.check_out).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between hover:text-white">
         <button onClick={()=>navigate(-1)} className=" hover:text-white transition-all mb-4 px-4 py-2 bg-gradient-to-r from-blue-700 to-blue-300 bg-via-blue  shadow:sm rounded hover:bg-gray-100 flex items-center"> <ChevronLeft/> Back </button>
          <StatusBadge status={booking.status} />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Image */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-200">
              <img
                src={booking.image}
                alt={booking.title}
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full shadow-lg">
                <p className="text-sm font-semibold text-gray-900">Booking ID: {booking.id.slice(0, 8)}...</p>
              </div>
            </div>
          </div>

          {/* Right: Booking Info */}
          <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{booking.title}</h1>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <p>{booking.location}</p>
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-3">
              <InfoCard
                icon={Calendar}
                label="Check-In"
                value={checkInDate}
              />
              <InfoCard
                icon={Calendar}
                label="Check-Out"
                value={checkOutDate}
              />
              <InfoCard
                icon={DollarSign}
                label="Total Price"
                value={`₦${booking.total_price.toLocaleString()}`}
              />
            </div>

            {/* Amenities */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-semibold text-gray-900">Amenities</h2>
              </div>
              {booking.amenities.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {booking.amenities.map((amenity, i) => (
                    <span
                      key={i}
                      className="bg-gradient-to-r from-indigo-50 to-blue-50 px-4 py-2 rounded-full text-sm font-medium text-indigo-700 border border-indigo-200 hover:shadow-md transition-shadow"
                    >
                      ✓ {amenity}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm bg-gray-50 p-3 rounded-lg">
                  No amenities listed for this booking.
                </p>
              )}
            </div>

            {/* Metadata */}
            <div className="pt-6 border-t border-gray-200 space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium text-gray-700">Created:</span> {new Date(booking.created_at).toLocaleString()}
              </p>
              <p>
                <span className="font-medium text-gray-700">Last Updated:</span> {new Date(booking.updated_at).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}