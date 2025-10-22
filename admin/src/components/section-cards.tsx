"use client";

import { TrendingUp, TrendingDown, DollarSign, BookOpen, Percent, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAnalytics } from "@/services/analyticsService/analytics";

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Card skeleton
const CardSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
    <Skeleton className="h-4 w-24" />
    <Skeleton className="h-10 w-32" />
    <Skeleton className="h-6 w-20 rounded-full" />
    <div className="space-y-2 pt-4 border-t border-gray-100">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-3 w-40" />
    </div>
  </div>
);

// Stats skeleton grid
const StatsSkeleton = () => (
  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 px-2 lg:px-2">
    {[...Array(4)].map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

// Custom Stat Card Component
const StatCard = ({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  trendPercent, 
  trendLabel, 
  sublabel,
  gradient,
  iconBg 
}) => {
  const isPositive = trend === "up";

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 p-6 overflow-hidden transition-all duration-300 hover:border-gray-300 hover:shadow-xl">
      {/* Gradient background on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
            <p className="text-3xl font-bold text-gray-900 tabular-nums">{value}</p>
          </div>
          <div className={`p-3 rounded-xl ${iconBg} group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Trend Badge */}
        <div className="flex items-center gap-2">
          <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 border ${
            isPositive 
              ? 'bg-green-50 text-green-700 border-green-200' 
              : 'bg-red-50 text-red-700 border-red-200'
          }`}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {trendPercent}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 space-y-1">
          <div className="flex items-center gap-2 font-medium text-gray-900">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span>{trendLabel}</span>
          </div>
          <p className="text-sm text-gray-600">{sublabel}</p>
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </div>
  );
};

export function SectionCards() {
  const today = new Date();
  const priorDate = new Date().setDate(today.getDate() - 30);
  const from = new Date(priorDate).toISOString().split("T")[0];
  const to = today.toISOString().split("T")[0];
  
  const { data, isLoading, isError } = useQuery({
    queryKey: ["analytics"],
    queryFn: () => getAnalytics(from, to),
  });

  if (isLoading) {
    return <StatsSkeleton />;
  }

  if (isError) {
    return (
      <div className="p-6 text-center bg-red-50 border border-red-200 rounded-2xl text-red-700 font-semibold">
        Failed to load analytics. Please try again later.
      </div>
    );
  }

  const stats = data?.data || {
    totalRevenue: 0,
    netProfit: 0,
    avgOccupancy: 0,
    totalBookings: 0,
    totalRevenueChange: 0,
    netProfitChange: 0,
    avgOccupancyChange: 0,
    totalBookingsChange: 0,
  };

  // Format currency
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(value);

  // Format numbers with commas
  const formatNumber = (num) => new Intl.NumberFormat("en-US").format(Math.round(num));

  return (
    <div className="grid grid-cols-2 gap-4 px-2 lg:px-2 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {/* Total Revenue */}
      <StatCard
        icon={DollarSign}
        label="Total Revenue"
        value={formatCurrency(stats.totalRevenue)}
        trend={stats.totalRevenueChange >= 0 ? "up" : "down"}
        trendPercent={`${stats.totalRevenueChange >= 0 ? '+' : ''}${stats.totalRevenueChange.toFixed(1)}%`}
        trendLabel={stats.totalRevenueChange >= 0 ? "Trending up this month" : "Trending down this month"}
        sublabel="Revenue trend overview"
        gradient="from-blue-500 to-cyan-500"
        iconBg="bg-gradient-to-br from-blue-500 to-cyan-600"
      />

      {/* Total Bookings */}
      <StatCard
        icon={BookOpen}
        label="Total Bookings"
        value={formatNumber(stats.totalBookings)}
        trend={stats.totalBookingsChange >= 0 ? "up" : "down"}
        trendPercent={`${stats.totalBookingsChange >= 0 ? '+' : ''}${stats.totalBookingsChange.toFixed(1)}%`}
        trendLabel={stats.totalBookingsChange >= 0 ? "More bookings this period" : "Fewer bookings this period"}
        sublabel="Stable growth observed"
        gradient="from-emerald-500 to-teal-500"
        iconBg="bg-gradient-to-br from-emerald-500 to-teal-600"
      />

      {/* Average Occupancy */}
      <StatCard
        icon={Percent}
        label="Average Occupancy"
        value={`${formatNumber(stats.avgOccupancy)}%`}
        trend={stats.avgOccupancyChange >= 0 ? "up" : "down"}
        trendPercent={`${stats.avgOccupancyChange >= 0 ? '+' : ''}${stats.avgOccupancyChange.toFixed(1)}%`}
        trendLabel={stats.avgOccupancyChange >= 0 ? "Occupancy improving" : "Slight dip this period"}
        sublabel="Monitor property utilization"
        gradient="from-amber-500 to-orange-500"
        iconBg="bg-gradient-to-br from-amber-500 to-orange-600"
      />

      {/* Net Profit */}
      <StatCard
        icon={Target}
        label="Net Profit"
        value={formatCurrency(stats.netProfit)}
        trend={stats.netProfitChange >= 0 ? "up" : "down"}
        trendPercent={`${stats.netProfitChange >= 0 ? '+' : ''}${stats.netProfitChange.toFixed(1)}%`}
        trendLabel={stats.netProfitChange >= 0 ? "Profits increasing steadily" : "Profits declining"}
        sublabel="Healthy margin growth"
        gradient="from-purple-500 to-pink-500"
        iconBg="bg-gradient-to-br from-purple-500 to-pink-600"
      />
    </div>
  );
}