"use client"

import { useState, useEffect } from "react"
import { useAnalytics } from "@/hooks/useAnalytics"
import { 
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts"
import { 
  Download, 
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Home,
  Users,
  CreditCard,
  Clock,
  Filter,
  RefreshCw,
  FileText,
  BarChart3,
  Activity,
  AlertTriangle,
  Star,
  MapPin,
  ChevronUp,
  ChevronDown,
  Mail,
  Phone,
  Eye,
  Settings
} from "lucide-react"

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<string>("this_month")
  const {analyticsData} = useAnalytics()


  console.log(analyticsData)
  const [reportType, setReportType] = useState<string>("overview")
  const [loading, setLoading] = useState(false)
  const [selectedMetric, setSelectedMetric] = useState<string>("revenue")
  const [showInsights, setShowInsights] = useState(true)

  // Sample data for charts
  const revenueData = [
    { month: 'Jan', revenue: 45000, expenses: 12000, profit: 33000, bookings: 28, occupancy: 68 },
    { month: 'Feb', revenue: 52000, expenses: 13500, profit: 38500, bookings: 32, occupancy: 72 },
    { month: 'Mar', revenue: 48000, expenses: 11800, profit: 36200, bookings: 29, occupancy: 65 },
    { month: 'Apr', revenue: 61000, expenses: 14200, profit: 46800, bookings: 35, occupancy: 78 },
    { month: 'May', revenue: 55000, expenses: 13100, profit: 41900, bookings: 33, occupancy: 82 },
    { month: 'Jun', revenue: 58000, expenses: 14800, profit: 43200, bookings: 36, occupancy: 85 },
    { month: 'Jul', revenue: 62000, expenses: 15200, profit: 46800, bookings: 38, occupancy: 92 },
    { month: 'Aug', revenue: 59000, expenses: 14600, profit: 44400, bookings: 37, occupancy: 88 },
    { month: 'Sep', revenue: 64000, expenses: 15800, profit: 48200, bookings: 39, occupancy: 79 }
  ]

  const propertyPerformance = [
    { 
      property: 'Downtown Apt', 
      revenue: 125000, 
      bookings: 42, 
      occupancy: 89,
      rating: 4.8,
      location: 'Downtown',
      type: 'Apartment',
      trend: 'up'
    },
    { 
      property: 'Family House', 
      revenue: 98000, 
      bookings: 28, 
      occupancy: 73,
      rating: 4.6,
      location: 'Suburbs',
      type: 'House',
      trend: 'down'
    },
    { 
      property: 'Studio Condo', 
      revenue: 76000, 
      bookings: 38, 
      occupancy: 82,
      rating: 4.4,
      location: 'Midtown',
      type: 'Studio',
      trend: 'up'
    },
    { 
      property: 'Office Space', 
      revenue: 156000, 
      bookings: 24, 
      occupancy: 95,
      rating: 4.9,
      location: 'Business District',
      type: 'Commercial',
      trend: 'up'
    },
    { 
      property: 'Suburban Home', 
      revenue: 89000, 
      bookings: 31, 
      occupancy: 68,
      rating: 4.3,
      location: 'Suburbs',
      type: 'House',
      trend: 'stable'
    }
  ]

  const paymentMethods = [
    { name: 'Credit Card', value: 45, color: '#3B82F6', amount: 234000 },
    { name: 'Bank Transfer', value: 30, color: '#10B981', amount: 156000 },
    { name: 'Digital Wallet', value: 15, color: '#F59E0B', amount: 78000 },
    { name: 'Cash', value: 8, color: '#8B5CF6', amount: 41600 },
    { name: 'Check', value: 2, color: '#6B7280', amount: 10400 }
  ]

  const bookingSources = [
    { name: 'Direct', value: 35, color: '#8B5CF6', bookings: 86 },
    { name: 'Airbnb', value: 25, color: '#EF4444', bookings: 61 },
    { name: 'Booking.com', value: 20, color: '#3B82F6', bookings: 49 },
    { name: 'Expedia', value: 15, color: '#F59E0B', bookings: 37 },
    { name: 'Other', value: 5, color: '#6B7280', bookings: 12 }
  ]

  const guestDemographics = [
    { age: '18-25', count: 23, color: '#8B5CF6' },
    { age: '26-35', count: 67, color: '#3B82F6' },
    { age: '36-45', count: 89, color: '#10B981' },
    { age: '46-55', count: 45, color: '#F59E0B' },
    { age: '55+', count: 21, color: '#EF4444' }
  ]

  const insights = [
    {
      type: 'positive',
      title: 'Revenue Growth',
      description: 'Monthly revenue increased by 12.5% compared to last month',
      action: 'Continue current pricing strategy'
    },
    {
      type: 'warning',
      title: 'Occupancy Decline',
      description: 'September occupancy dropped 9% from August peak',
      action: 'Consider promotional offers for October'
    },
    {
      type: 'info',
      title: 'Booking Pattern',
      description: 'Direct bookings increased by 18% this quarter',
      action: 'Invest more in direct marketing'
    },
    {
      type: 'negative',
      title: 'Expense Alert',
      description: 'Maintenance costs exceeded budget by 15%',
      action: 'Review vendor contracts and pricing'
    }
  ]

  const stats = {
    totalRevenue: 520000,
    totalExpenses: 128000,
    totalProfit: 392000,
    avgOccupancy: 79,
    totalBookings: 245,
    totalProperties: 6,
    avgDailyRate: 180,
    revenueTrend: 12.5,
    avgRating: 4.6,
    responseRate: 98
  }

  const handleRefresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatPercent = (value: number) => {
    return `${value}%`
  }

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500" />
      default: return <span className="w-4 h-4 bg-gray-400 rounded-full"></span>
    }
  }

  const getInsightIcon = (type: string) => {
    switch(type) {
      case 'positive': return <TrendingUp className="w-5 h-5 text-green-500" />
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'negative': return <TrendingDown className="w-5 h-5 text-red-500" />
      default: return <Activity className="w-5 h-5 text-blue-500" />
    }
  }

  const exportData = () => {
    const data = {
      reportType,
      dateRange,
      generatedAt: new Date().toISOString(),
      stats,
      revenueData,
      propertyPerformance
    }
    
    const dataStr = JSON.stringify(data, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `property-report-${dateRange}-${Date.now()}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50">
      {/* Fixed Header */}
      <div className="w-full p-4 sm:p-6 bg-white border-b shadow-sm">
        <div className="max-w-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
              <p className="text-gray-600 mt-1">Track performance and insights across your portfolio</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">{stats.totalProperties} Properties</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button 
                onClick={handleRefresh}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors"
                disabled={loading}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button 
                onClick={exportData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-lg font-bold text-green-600">{formatPrice(stats.totalRevenue)}</p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +{stats.revenueTrend}% vs last month
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Net Profit</p>
                  <p className="text-lg font-bold text-blue-600">{formatPrice(stats.totalProfit)}</p>
                  <p className="text-xs text-blue-500">75.4% margin</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-purple-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Avg Occupancy</p>
                  <p className="text-lg font-bold text-purple-600">{stats.avgOccupancy}%</p>
                  <p className="text-xs text-gray-500">Target: 85%</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-lg font-bold text-indigo-600">{stats.totalBookings}</p>
                  <p className="text-xs text-indigo-500">+23 vs last month</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-yellow-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">New Customers</p>
                  <p className="text-lg font-bold text-yellow-600">{stats.avgRating}</p>
                  <p className="text-xs text-gray-500">245 reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="w-full bg-white border-b shadow-sm">
        <div className="p-4 max-w-full">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-2 flex-shrink-0">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="this_week">This Week</option>
                <option value="this_month">This Month</option>
                <option value="last_month">Last Month</option>
                <option value="this_quarter">This Quarter</option>
                <option value="last_quarter">Last Quarter</option>
                <option value="this_year">This Year</option>
                <option value="last_year">Last Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>

            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-shrink-0"
            >
              <option value="overview">Overview Dashboard</option>
              <option value="revenue">Revenue Analysis</option>
              <option value="occupancy">Occupancy Report</option>
              <option value="property">Property Performance</option>
              <option value="booking">Booking Analysis</option>
              <option value="guest">Guest Demographics</option>
              <option value="financial">Financial Summary</option>
            </select>

            <button
              onClick={() => setShowInsights(!showInsights)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                showInsights 
                  ? 'bg-blue-50 border-blue-200 text-blue-700' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Eye className="w-4 h-4 inline mr-2" />
              {showInsights ? 'Hide' : 'Show'} Insights
            </button>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      {showInsights && (
        <div className="w-full bg-gradient-to-r from-blue-50 to-purple-50 border-b">
          <div className="p-4 sm:p-6 max-w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights & Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {insights.map((insight, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getInsightIcon(insight.type)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm">{insight.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                      <p className="text-xs text-blue-600 mt-2 font-medium">{insight.action}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Charts Container */}
      <div className="flex-1 w-full p-4 sm:p-6 overflow-auto">
        <div className="max-w-full space-y-6">
          {/* Revenue Trend Chart */}
          <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Revenue Performance</h3>
                <p className="text-sm text-gray-600">Monthly trends with detailed breakdown</p>
              </div>
              <div className="flex items-center gap-4">
                <select
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  className="text-sm border rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="revenue">Revenue</option>
                  <option value="profit">Profit</option>
                  <option value="occupancy">Occupancy</option>
                  <option value="bookings">Bookings</option>
                </select>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {selectedMetric === 'occupancy' ? (
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Area 
                      type="monotone" 
                      dataKey="occupancy" 
                      stroke="#8B5CF6" 
                      fill="#8B5CF6" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => 
                      selectedMetric === 'bookings' ? value : formatPrice(Number(value))
                    } />
                    <Legend />
                    {selectedMetric === 'revenue' && (
                      <>
                        <Bar dataKey="revenue" fill="#3B82F6" name="Revenue" />
                        <Bar dataKey="expenses" fill="#EF4444" name="Expenses" />
                        <Bar dataKey="profit" fill="#10B981" name="Profit" />
                      </>
                    )}
                    {selectedMetric === 'profit' && (
                      <Bar dataKey="profit" fill="#10B981" name="Net Profit" />
                    )}
                    {selectedMetric === 'bookings' && (
                      <Bar dataKey="bookings" fill="#8B5CF6" name="Bookings" />
                    )}
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Methods */}
            <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
                  <p className="text-sm text-gray-600">Revenue distribution by payment type</p>
                </div>
                <CreditCard className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-64 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentMethods}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {paymentMethods.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [
                      `${value}%`,
                      paymentMethods.find(p => p.name === name)?.amount ? 
                        formatPrice(paymentMethods.find(p => p.name === name)!.amount) : ''
                    ]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: method.color }}
                      ></div>
                      <span className="text-gray-700">{method.name}</span>
                    </div>
                    <span className="font-medium">{formatPrice(method.amount)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Sources */}
            <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Booking Sources</h3>
                  <p className="text-sm text-gray-600">Distribution by platform</p>
                </div>
                <Users className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-64 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bookingSources} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={80} />
                    <Tooltip formatter={(value) => [`${value} bookings`, 'Bookings']} />
                    <Bar dataKey="bookings" fill="#8B5CF6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {bookingSources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: source.color }}
                      ></div>
                      <span className="text-gray-700">{source.name}</span>
                    </div>
                    <span className="font-medium">{source.bookings} bookings</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Property Performance Table */}
          <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Property Performance</h3>
                <p className="text-sm text-gray-600">Detailed metrics for each property</p>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="overflow-auto">
              <table className="w-full min-w-max">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="p-4 text-left text-sm font-semibold text-gray-900">Property</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Type</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Location</th>
                    <th className="p-4 text-right text-sm font-semibold text-gray-900">Revenue</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Bookings</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Avg Rate</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Occupancy</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Rating</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-900">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {propertyPerformance.map((property, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{property.property}</div>
                      </td>
                      <td className="p-4 text-center">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                          {property.type}
                        </span>
                      </td>
                      <td className="p-4 text-center text-gray-600 text-sm">
                        <div className="flex items-center justify-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {property.location}
                        </div>
                      </td>
                      <td className="p-4 text-right font-semibold text-green-600">
                        {formatPrice(property.revenue)}
                      </td>
                      <td className="p-4 text-center text-gray-600">{property.bookings}</td>
                      <td className="p-4 text-center text-gray-600">
                        {formatPrice(Math.round(property.revenue / property.bookings))}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded-full text-sm font-medium ${
                          property.occupancy >= 80 
                            ? 'bg-green-100 text-green-800' 
                            : property.occupancy >= 60 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {property.occupancy}%
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{property.rating}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        {getTrendIcon(property.trend)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Guest Demographics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Guest Demographics</h3>
                  <p className="text-sm text-gray-600">Age distribution of guests</p>
                </div>
                <Users className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={guestDemographics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="age" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} guests`, 'Count']} />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue by Month (Line Chart) */}
            <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Monthly Trends</h3>
                  <p className="text-sm text-gray-600">Revenue and occupancy trends</p>
                </div>
                <Activity className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'occupancy' ? `${value}%` : formatPrice(Number(value)),
                        name === 'occupancy' ? 'Occupancy Rate' : 'Revenue'
                      ]}
                    />
                    <Legend />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      name="Revenue"
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="occupancy" 
                      stroke="#8B5CF6" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Occupancy %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Action Items & Recommendations */}
          <div className="bg-white p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Action Items & Next Steps</h3>
                <p className="text-sm text-gray-600">Recommended actions based on current data</p>
              </div>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Optimize Pricing</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      Downtown Apt has 89% occupancy. Consider increasing rates by 10-15%.
                    </p>
                    <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                      Review Pricing →
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-1">Marketing Boost</h4>
                    <p className="text-sm text-yellow-700 mb-2">
                      Suburban Home has low occupancy (68%). Launch targeted ads.
                    </p>
                    <button className="text-xs text-yellow-600 hover:text-yellow-800 font-medium">
                      Create Campaign →
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Star className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Guest Experience</h4>
                    <p className="text-sm text-green-700 mb-2">
                      Average rating is 4.6. Focus on amenities to reach 4.8+.
                    </p>
                    <button className="text-xs text-green-600 hover:text-green-800 font-medium">
                      View Feedback →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{formatPrice(stats.totalRevenue)}</div>
                <div className="text-sm text-gray-300">YTD Revenue</div>
                <div className="text-xs text-green-400 mt-1">↗ +{stats.revenueTrend}%</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{stats.totalBookings}</div>
                <div className="text-sm text-gray-300">Total Bookings</div>
                <div className="text-xs text-blue-400 mt-1">Across {stats.totalProperties} properties</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{stats.avgOccupancy}%</div>
                <div className="text-sm text-gray-300">Avg Occupancy</div>
                <div className="text-xs text-purple-400 mt-1">Target: 85%</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{stats.responseRate}%</div>
                <div className="text-sm text-gray-300">Response Rate</div>
                <div className="text-xs text-yellow-400 mt-1">Within 1 hour</div>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="bg-white p-6 rounded-lg border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Export Options</h3>
                <p className="text-sm text-gray-600">Download reports in various formats</p>
              </div>
              <Download className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={exportData}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                JSON Report
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Excel Export
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2">
                <FileText className="w-4 h-4" />
                PDF Report
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )}