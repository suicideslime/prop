import { SectionCards } from '@/components/section-cards'
import OverviewQuickActions from '@/components/QuickAction'
import { ArrowUpRight, ArrowDownRight, Zap, DollarSign, Calendar, TrendingUp, Percent } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getAnalytics } from '@/services/analyticsService/analytics'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSidebar } from '@/context/sideBarContext'
// Skeleton component
const Skeleton = ({ className = '' }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
)

// Welcome banner skeleton
const WelcomeBannerSkeleton = () => (
  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-100">
    <Skeleton className="h-8 w-64 mb-3" />
    <Skeleton className="h-4 w-96" />
  </div>
)

// Advanced stat card skeleton
const StatCardSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1">
        <Skeleton className="h-4 w-24 mb-3" />
        <Skeleton className="h-10 w-32 mb-2" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="w-14 h-14 rounded-xl" />
    </div>
  </div>
)

// Quick stats skeleton
const QuickStatsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
    {[...Array(4)].map((_, i) => (
      <StatCardSkeleton key={i} />
    ))}
  </div>
)

// SectionCards Skeleton
const SectionCardsSkeleton = () => (
  <div className="space-y-6 mb-8">
    <div>
      <Skeleton className="h-8 w-48 mb-2" />
      <Skeleton className="h-4 w-64" />
    </div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="w-8 h-8 rounded-lg" />
          </div>
          <Skeleton className="h-12 w-24" />
          <Skeleton className="h-4 w-40" />
        </div>
      ))}
    </div>
  </div>
)

// QuickActions Skeleton
const QuickActionsSkeleton = () => (
  <section className="space-y-6">
    <div>
      <Skeleton className="h-8 w-48 mb-2" />
      <Skeleton className="h-4 w-80" />
    </div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4 hover:shadow-lg transition-shadow">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  </section>
)

// Custom Stat Card Component
const StatCard = ({ icon: Icon, label, value, trend, trendValue, bgColor, iconBgColor }) => {
  const isPositive = trend === 'up'

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 p-6 overflow-hidden relative">
      {/* Animated background gradient */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${bgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full blur-3xl`} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
            <p className="text-3xl font-bold text-gray-900 mb-3">{value}</p>
            <div className="flex items-center gap-2">
              {isPositive ? (
                <ArrowUpRight className="w-4 h-4 text-green-600" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {trendValue}
              </span>
              <span className="text-sm text-gray-500">from last month</span>
            </div>
          </div>

          {/* Icon Container */}
          <div className={`p-4 rounded-xl ${iconBgColor} group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity" style={{
        background: bgColor === 'bg-blue-500' ? 'linear-gradient(90deg, #3b82f6, transparent)' :
                   bgColor === 'bg-green-500' ? 'linear-gradient(90deg, #10b981, transparent)' :
                   bgColor === 'bg-yellow-500' ? 'linear-gradient(90deg, #eab308, transparent)' :
                   'linear-gradient(90deg, #6366f1, transparent)'
      }} />
    </div>
  )
}

function HomePage() {
  const today = new Date()
  const{isCollapsedDesktop}= useSidebar()
  const priorDate = new Date().setDate(today.getDate() - 30)
  const from = new Date(priorDate).toISOString().split("T")[0]
  const to = today.toISOString().split("T")[0]
  const navigate = useNavigate()

  const { data, isLoading,error } = useQuery({
    queryKey: ["analytics"],
    queryFn: () => getAnalytics(from, to),
  })

  const stats = data?.data || {
    totalRevenue: 0,
    netProfit: 0,
    avgOccupancy: 0,
    totalBookings: 0,
    totalRevenueChange: 0,
    netProfitChange: 0,
    avgOccupancyChange: 0,
    totalBookingsChange: 0,
  }

  // Format currency
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(value)

  // Format numbers with commas
  const formatNumber = (num) => new Intl.NumberFormat("en-US").format(Math.round(num))

      useEffect(() => {
       if (error) {
         const timeout = setTimeout(() => {
           window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`;
         }, 10000);
     
         return () => clearTimeout(timeout);
       }
     }, [error]);
     
     if (error) {
       return (
         <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
           <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
             <p className="text-red-900 font-semibold">
               Error loading Page Redirecting to login...
             </p>
           </div>
         </div>
       );
     }
       
  return (
    <div  className={`flex pverflow-x-hidden flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <main className="flex flex-col py-8 gap-8 px-4 sm:px-6 lg:px-8  w-full">
      
        
        {/* Welcome Banner */}
        {isLoading ? (
          <WelcomeBannerSkeleton />
        ) : (
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 mb-4 text-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5" />
                <span className="text-blue-100 text-sm font-semibold">Platform Overview</span>
              </div>
              <h2 className="text-4xl font-bold mb-2">Welcome back!</h2>
              <p className="text-blue-50 text-lg">Here's a snapshot of your platform's performance</p>
            </div>
          </div>
        )}

        {/* Advanced Stat Cards - Dynamic from Backend */}
        {isLoading ? (
          <QuickStatsSkeleton />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
            {/* Total Revenue */}
            <StatCard
              icon={DollarSign}
              label="Total Revenue"
              value={formatCurrency(stats.totalRevenue)}
              trend={stats.totalRevenueChange >= 0 ? "up" : "down"}
              trendValue={`${stats.totalRevenueChange >= 0 ? '+' : ''}${stats.totalRevenueChange.toFixed(1)}%`}
              bgColor="bg-blue-500"
              iconBgColor="bg-gradient-to-br from-blue-500 to-blue-600"
            />

            {/* Total Revenue Change */}
            <StatCard
              icon={TrendingUp}
              label="Revenue Change"
              value={`${stats.totalRevenueChange.toFixed(1)}%`}
              trend={stats.totalRevenueChange >= 0 ? "up" : "down"}
              trendValue={`${stats.totalRevenueChange >= 0 ? '+' : ''}${stats.totalRevenueChange.toFixed(1)}%`}
              bgColor="bg-cyan-500"
              iconBgColor="bg-gradient-to-br from-cyan-500 to-blue-600"
            />

            {/* Total Bookings */}
            <StatCard
              icon={Calendar}
              label="Total Bookings"
              value={formatNumber(stats.totalBookings)}
              trend={stats.totalBookingsChange >= 0 ? "up" : "down"}
              trendValue={`${stats.totalBookingsChange >= 0 ? '+' : ''}${stats.totalBookingsChange.toFixed(1)}%`}
              bgColor="bg-green-500"
              iconBgColor="bg-gradient-to-br from-green-500 to-emerald-600"
            />

            {/* Total Bookings Change */}
            <StatCard
              icon={TrendingUp}
              label="Bookings Change"
              value={`${stats.totalBookingsChange.toFixed(1)}%`}
              trend={stats.totalBookingsChange >= 0 ? "up" : "down"}
              trendValue={`${stats.totalBookingsChange >= 0 ? '+' : ''}${stats.totalBookingsChange.toFixed(1)}%`}
              bgColor="bg-emerald-500"
              iconBgColor="bg-gradient-to-br from-emerald-500 to-teal-600"
            />

            {/* Average Occupancy */}
            <StatCard
              icon={Percent}
              label="Average Occupancy"
              value={`${formatNumber(stats.avgOccupancy)}%`}
              trend={stats.avgOccupancyChange >= 0 ? "up" : "down"}
              trendValue={`${stats.avgOccupancyChange >= 0 ? '+' : ''}${stats.avgOccupancyChange.toFixed(1)}%`}
              bgColor="bg-yellow-500"
              iconBgColor="bg-gradient-to-br from-yellow-500 to-amber-600"
            />

            {/* Average Occupancy Change */}
            <StatCard
              icon={TrendingUp}
              label="Occupancy Change"
              value={`${stats.avgOccupancyChange.toFixed(1)}%`}
              trend={stats.avgOccupancyChange >= 0 ? "up" : "down"}
              trendValue={`${stats.avgOccupancyChange >= 0 ? '+' : ''}${stats.avgOccupancyChange.toFixed(1)}%`}
              bgColor="bg-amber-500"
              iconBgColor="bg-gradient-to-br from-amber-500 to-orange-600"
            />

            {/* Net Profit */}
            <StatCard
              icon={DollarSign}
              label="Net Profit"
              value={formatCurrency(stats.netProfit)}
              trend={stats.netProfitChange >= 0 ? "up" : "down"}
              trendValue={`${stats.netProfitChange >= 0 ? '+' : ''}${stats.netProfitChange.toFixed(1)}%`}
              bgColor="bg-purple-500"
              iconBgColor="bg-gradient-to-br from-purple-500 to-indigo-600"
            />

            {/* Net Profit Change */}
            <StatCard
              icon={TrendingUp}
              label="Profit Change"
              value={`${stats.netProfitChange.toFixed(1)}%`}
              trend={stats.netProfitChange >= 0 ? "up" : "down"}
              trendValue={`${stats.netProfitChange >= 0 ? '+' : ''}${stats.netProfitChange.toFixed(1)}%`}
              bgColor="bg-indigo-500"
              iconBgColor="bg-gradient-to-br from-indigo-500 to-purple-600"
            />
          </div>
        )}

        {/* Section Cards */}
        {isLoading ? <SectionCardsSkeleton /> : <SectionCards />}

        {/* Quick Actions */}
        {isLoading ? <QuickActionsSkeleton /> : <OverviewQuickActions />}
      </main>
    </div>
  )
}

export default HomePage