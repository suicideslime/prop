"use client"

import { useState, useEffect, useMemo } from "react"
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Plus, 
  Filter,
  Calendar,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  MapPin,
  Phone,
  Mail,
  Star
} from "lucide-react"

// Booking type definition
export type Booking = {
  id: string
  guestName: string
  email: string
  phone: string
  property: string
  propertyAddress: string
  checkIn: string
  checkOut: string
  nights: number
  guests: number
  totalAmount: number
  amountPaid: number
  status: "confirmed" | "pending" | "checked_in" | "checked_out" | "cancelled"
  bookingDate: string
  specialRequests?: string
  rating?: number
  paymentStatus: "paid" | "partial" | "pending"
  source: "direct" | "booking_com" | "airbnb" | "expedia" | "other"
}

type SortConfig = {
  key: keyof Booking
  direction: 'asc' | 'desc'
} | null

export default function BookingsPage() {
  const [data, setData] = useState<Booking[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sourceFilter, setSourceFilter] = useState<string>("all")

  useEffect(() => {
    // Sample data - replace with your API call
    setData([
      {
        id: "BK001",
        guestName: "Alice Johnson",
        email: "alice@email.com",
        phone: "+1-555-0123",
        property: "Modern Downtown Apartment",
        propertyAddress: "123 Main St, New York, NY",
        checkIn: "2025-09-25",
        checkOut: "2025-09-28",
        nights: 3,
        guests: 2,
        totalAmount: 450,
        amountPaid: 450,
        status: "confirmed",
        bookingDate: "2025-09-15",
        paymentStatus: "paid",
        source: "direct",
        rating: 4.8
      },
      {
        id: "BK002",
        guestName: "Robert Smith",
        email: "robert@email.com",
        phone: "+1-555-0456",
        property: "Luxury Family House",
        propertyAddress: "456 Oak Ave, Los Angeles, CA",
        checkIn: "2025-10-01",
        checkOut: "2025-10-07",
        nights: 6,
        guests: 4,
        totalAmount: 1260,
        amountPaid: 630,
        status: "confirmed",
        bookingDate: "2025-09-18",
        paymentStatus: "partial",
        source: "airbnb",
        specialRequests: "Late check-in requested"
      },
      {
        id: "BK003",
        guestName: "Emma Wilson",
        email: "emma@email.com",
        phone: "+1-555-0789",
        property: "Cozy Studio Condo",
        propertyAddress: "321 Park Lane, Miami, FL",
        checkIn: "2025-09-22",
        checkOut: "2025-09-24",
        nights: 2,
        guests: 1,
        totalAmount: 200,
        amountPaid: 200,
        status: "checked_in",
        bookingDate: "2025-09-10",
        paymentStatus: "paid",
        source: "booking_com"
      },
      {
        id: "BK004",
        guestName: "Michael Brown",
        email: "michael@email.com",
        phone: "+1-555-0321",
        property: "Suburban Family Home",
        propertyAddress: "555 Maple St, Austin, TX",
        checkIn: "2025-09-15",
        checkOut: "2025-09-20",
        nights: 5,
        guests: 3,
        totalAmount: 800,
        amountPaid: 800,
        status: "checked_out",
        bookingDate: "2025-09-01",
        paymentStatus: "paid",
        source: "expedia",
        rating: 4.9
      },
      {
        id: "BK005",
        guestName: "Sarah Davis",
        email: "sarah@email.com",
        phone: "+1-555-0654",
        property: "Downtown Office Space",
        propertyAddress: "789 Business Blvd, Chicago, IL",
        checkIn: "2025-10-15",
        checkOut: "2025-10-18",
        nights: 3,
        guests: 2,
        totalAmount: 600,
        amountPaid: 0,
        status: "pending",
        bookingDate: "2025-09-20",
        paymentStatus: "pending",
        source: "direct",
        specialRequests: "Airport pickup needed"
      },
      {
        id: "BK006",
        guestName: "David Martinez",
        email: "david@email.com",
        phone: "+1-555-0987",
        property: "Modern Downtown Apartment",
        propertyAddress: "123 Main St, New York, NY",
        checkIn: "2025-09-30",
        checkOut: "2025-10-03",
        nights: 3,
        guests: 1,
        totalAmount: 450,
        amountPaid: 0,
        status: "cancelled",
        bookingDate: "2025-09-12",
        paymentStatus: "pending",
        source: "booking_com"
      }
    ])
  }, [])

  const handleSort = (key: keyof Booking) => {
    let direction: 'asc' | 'desc' = 'asc'
    
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    
    setSortConfig({ key, direction })
  }

  const sortedAndFilteredData = useMemo(() => {
    let filteredData = data

    // Filter by search term
    if (searchTerm) {
      filteredData = data.filter(booking =>
        booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filteredData = filteredData.filter(booking => booking.status === statusFilter)
    }

    // Filter by source
    if (sourceFilter !== "all") {
      filteredData = filteredData.filter(booking => booking.source === sourceFilter)
    }

    // Sort data
    if (sortConfig) {
      filteredData = [...filteredData].sort((a, b) => {
        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1
        }
        return 0
      })
    }

    return filteredData
  }, [data, searchTerm, sortConfig, statusFilter, sourceFilter])

  const stats = {
    totalBookings: data.length,
    totalRevenue: data.reduce((sum, booking) => sum + booking.totalAmount, 0),
    confirmedBookings: data.filter(b => b.status === 'confirmed').length,
    activeGuests: data.filter(b => b.status === 'checked_in').length,
    pendingBookings: data.filter(b => b.status === 'pending').length,
    occupancyRate: Math.round((data.filter(b => ['confirmed', 'checked_in'].includes(b.status)).length / data.length) * 100),
    avgRating: data.filter(b => b.rating).reduce((sum, b) => sum + (b.rating || 0), 0) / data.filter(b => b.rating).length
  }

  const getSortIcon = (columnKey: keyof Booking) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return null
    }
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
  }

  const getStatusStyles = (status: string) => {
    const styles = {
      confirmed: "bg-blue-100 text-blue-800 border-blue-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      checked_in: "bg-green-100 text-green-800 border-green-200",
      checked_out: "bg-gray-100 text-gray-800 border-gray-200",
      cancelled: "bg-red-100 text-red-800 border-red-200"
    }
    return styles[status as keyof typeof styles]
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      confirmed: <CheckCircle className="w-4 h-4 text-blue-600" />,
      pending: <Clock className="w-4 h-4 text-yellow-600" />,
      checked_in: <CheckCircle className="w-4 h-4 text-green-600" />,
      checked_out: <CheckCircle className="w-4 h-4 text-gray-600" />,
      cancelled: <XCircle className="w-4 h-4 text-red-600" />
    }
    return icons[status as keyof typeof icons]
  }

  const getPaymentStatusStyles = (status: string) => {
    const styles = {
      paid: "bg-green-100 text-green-800",
      partial: "bg-yellow-100 text-yellow-800",
      pending: "bg-red-100 text-red-800"
    }
    return styles[status as keyof typeof styles]
  }

  const getSourceStyles = (source: string) => {
    const styles = {
      direct: "bg-purple-100 text-purple-800",
      booking_com: "bg-blue-100 text-blue-800",
      airbnb: "bg-red-100 text-red-800",
      expedia: "bg-yellow-100 text-yellow-800",
      other: "bg-gray-100 text-gray-800"
    }
    return styles[source as keyof typeof styles]
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getDaysUntil = (dateString: string) => {
    const today = new Date()
    const targetDate = new Date(dateString)
    const diffTime = targetDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50">
      {/* Fixed Header */}
      <div className="w-full p-4 sm:p-6 bg-white border-b shadow-sm">
        <div className="max-w-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Bookings</h1>
              <p className="text-gray-600 mt-1">Manage reservations and guest stays</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors flex-shrink-0">
              <Plus className="w-4 h-4" />
              New Booking
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-xl font-bold">{stats.totalBookings}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Confirmed</p>
                  <p className="text-xl font-bold text-green-600">{stats.confirmedBookings}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Active Guests</p>
                  <p className="text-xl font-bold text-purple-600">{stats.activeGuests}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-xl font-bold text-yellow-600">{stats.pendingBookings}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Occupancy</p>
                  <p className="text-xl font-bold">{stats.occupancyRate}%</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Avg Rating</p>
                  <p className="text-xl font-bold">{stats.avgRating.toFixed(1)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Revenue</p>
                  <p className="text-lg font-bold">{formatPrice(stats.totalRevenue)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Filters */}
      <div className="w-full bg-white border-b shadow-sm">
        <div className="p-4 max-w-full">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search bookings, guests, properties..."
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 lg:gap-4">
              {/* Status Filter */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="checked_in">Checked In</option>
                  <option value="checked_out">Checked Out</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Source Filter */}
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-shrink-0"
              >
                <option value="all">All Sources</option>
                <option value="direct">Direct</option>
                <option value="airbnb">Airbnb</option>
                <option value="booking_com">Booking.com</option>
                <option value="expedia">Expedia</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Table Container */}
      <div className="flex-1 w-full bg-white">
        <div className="w-full h-full overflow-auto">
          <table className="w-full min-w-max">
            <thead className="sticky top-0 bg-gray-50 border-b z-10">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-72">
                  <button
                    className="flex items-center gap-1 hover:text-blue-600"
                    onClick={() => handleSort('guestName')}
                  >
                    Guest & Property
                    {getSortIcon('guestName')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-40">
                  <button
                    className="flex items-center gap-1 mx-auto hover:text-blue-600"
                    onClick={() => handleSort('checkIn')}
                  >
                    Check-in / Check-out
                    {getSortIcon('checkIn')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-24">
                  Duration
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  <button
                    className="flex items-center gap-1 mx-auto hover:text-blue-600"
                    onClick={() => handleSort('totalAmount')}
                  >
                    Amount
                    {getSortIcon('totalAmount')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  Status
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-24">
                  Source
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    No bookings found
                  </td>
                </tr>
              ) : (
                sortedAndFilteredData.map((booking) => (
                  <tr key={booking.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 whitespace-nowrap">
                      <div className="max-w-72">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Users className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900 truncate">{booking.guestName}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <span>{booking.guests} guest{booking.guests > 1 ? 's' : ''}</span>
                              {booking.rating && (
                                <>
                                  <span>•</span>
                                  <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                    <span>{booking.rating}</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-sm">
                          <p className="font-medium text-gray-800 truncate">{booking.property}</p>
                          <p className="text-gray-500 truncate text-xs">{booking.propertyAddress}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">{formatDate(booking.checkIn)}</p>
                        <p className="text-gray-500">{formatDate(booking.checkOut)}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {getDaysUntil(booking.checkIn) > 0 
                            ? `In ${getDaysUntil(booking.checkIn)} day${getDaysUntil(booking.checkIn) > 1 ? 's' : ''}` 
                            : getDaysUntil(booking.checkOut) >= 0 
                            ? 'Currently staying' 
                            : 'Completed'
                          }
                        </p>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className="text-sm font-medium text-gray-900">
                        {booking.nights} night{booking.nights > 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <div>
                        <span className="font-semibold text-gray-900 block">
                          {formatPrice(booking.totalAmount)}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusStyles(booking.paymentStatus)}`}>
                          {booking.paymentStatus === 'partial' 
                            ? `${formatPrice(booking.amountPaid)} paid` 
                            : booking.paymentStatus
                          }
                        </span>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(booking.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(booking.status)}`}>
                          {booking.status.replace('_', ' ').split(' ').map(word => 
                            word.charAt(0).toUpperCase() + word.slice(1)
                          ).join(' ')}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSourceStyles(booking.source)}`}>
                        {booking.source === 'booking_com' ? 'Booking.com' : 
                         booking.source.charAt(0).toUpperCase() + booking.source.slice(1).replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <MoreHorizontal className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}