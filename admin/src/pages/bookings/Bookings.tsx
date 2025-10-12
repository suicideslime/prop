"use client"

import { useState, useMemo } from "react"
import {
  ChevronUp,
  ChevronDown,
  Search,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
} from "lucide-react"
import { useBookings } from "@/hooks/useBookings"
import { useNavigate } from "react-router-dom"
// Booking type (matches UI needs)
export type Booking = {
  id: string
  guestName: string
  email: string
  property: string
  propertyAddress: string
  checkIn: string
  checkOut: string
  nights: number
  totalAmount: number
  amountPaid: number
  status: "confirmed" | "pending" | "checked_in" | "checked_out" | "cancelled"
  bookingDate: string
  paymentStatus: "paid" | "partial" | "pending"
  image?: string
}

type SortConfig = { key: keyof Booking; direction: "asc" | "desc" } | null

// Mock data for demonstration
const mockBookingsData = {
  data: [
    {
      id: "BK001",
      user: { full_name: "John Doe", email: "john@example.com" },
      property: {
        title: "Luxury Villa",
        location: "Lagos, Nigeria",
        images: [
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400",
        ],
      },
      check_in: "2025-10-15",
      check_out: "2025-10-20",
      total_price: 450000,
      payment: { amount: 450000, status: "successful" },
      status: "confirmed",
      created_at: "2025-10-01",
    },
    {
      id: "BK002",
      user: { full_name: "Jane Smith", email: "jane@example.com" },
      property: {
        title: "Beach House",
        location: "Abuja, Nigeria",
        images: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
        ],
      },
      check_in: "2025-10-12",
      check_out: "2025-10-14",
      total_price: 180000,
      payment: { amount: 90000, status: "partial" },
      status: "pending",
      created_at: "2025-10-03",
    },
    {
      id: "BK003",
      user: { full_name: "Mike Johnson", email: "mike@example.com" },
      property: {
        title: "City Apartment",
        location: "Port Harcourt, Nigeria",
        images: [
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400",
        ],
      },
      check_in: "2025-10-10",
      check_out: "2025-10-12",
      total_price: 120000,
      payment: { amount: 120000, status: "successful" },
      status: "checked_in",
      created_at: "2025-09-28",
    },
  ],
}

export default function BookingsPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const {bookings:data,isLoading,isError}= useBookings()
  const pageSize = 7

  // Simulating hook data - replace with your actual useBookings hook
  // const data = mockBookingsData
  // const isLoading = false

  // Map backend → Booking type
  const mappedData: Booking[] = useMemo(() => {
    if (!data) return []
    return data.data.map((b: any) => {
      const nights =
        (new Date(b.check_out).getTime() - new Date(b.check_in).getTime()) /
        (1000 * 60 * 60 * 24)

      let paymentStatus: Booking["paymentStatus"] = "pending"
      if (b.payment?.status === "successful") paymentStatus = "paid"
      else if (b.payment?.status === "partial") paymentStatus = "partial"

      let status: Booking["status"] = "pending"
      switch (b.status) {
        case "confirmed":
          status = "confirmed"
          break
        case "checked_in":
          status = "checked_in"
          break
        case "checked_out":
          status = "checked_out"
          break
        case "cancelled":
          status = "cancelled"
          break
        default:
          status = "pending"
      }

      return {
        id: b.id,
        guestName: b.user?.full_name || "Unknown Guest",
        email: b.user?.email || "N/A",
        property: b.property?.title || b.title,
        propertyAddress: b.property?.location || b.location,
        checkIn: b.check_in,
        checkOut: b.check_out,
        nights: nights > 0 ? nights : 1,
        totalAmount: b.total_price,
        amountPaid: b.payment?.amount || 0,
        status,
        bookingDate: b.created_at,
        paymentStatus,
        image: b.property?.images?.[0] || b.image,
      }
    })
  }, [data])

  // Stats
  const stats = useMemo(
    () => ({
      total: mappedData.length,
      confirmed: mappedData.filter((b) => b.status === "confirmed").length,
      checkedIn: mappedData.filter((b) => b.status === "checked_in").length,
      pending: mappedData.filter((b) => b.status === "pending").length,
    }),
    [mappedData]
  )

  // Sorting + Filtering + Searching
  const sortedAndFilteredData = useMemo(() => {
    let filteredData = mappedData

    if (searchTerm) {
      filteredData = filteredData.filter(
        (booking) =>
          booking.guestName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          booking.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== "all") {
      filteredData = filteredData.filter(
        (booking) => booking.status === statusFilter
      )
    }

    if (sortConfig) {
      filteredData = [...filteredData].sort((a, b) => {
        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]
        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1
        return 0
      })
    }

    return filteredData
  }, [mappedData, searchTerm, sortConfig, statusFilter])

  // Pagination
  const totalPages = Math.ceil(sortedAndFilteredData.length / pageSize)
  const paginatedData = sortedAndFilteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const handleSort = (key: keyof Booking) => {
    let direction: "asc" | "desc" = "asc"
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  if (isLoading) return <div>Loading bookings...</div>
  if (isError) return <div>Error loading bookings</div>

  return (
    <div className="p-4 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Bookings" value={stats.total} icon={<Calendar />} />
        <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle />} />
        <StatCard label="Checked In" value={stats.checkedIn} icon={<Clock />} />
        <StatCard label="Pending" value={stats.pending} icon={<XCircle />} />
      </div>

      {/* Search & Filter */}
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search bookings..."
          className="border p-2 rounded flex-1"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            setCurrentPage(1)
          }}
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value)
            setCurrentPage(1)
          }}
          className="border rounded p-2"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="checked_in">Checked In</option>
          <option value="checked_out">Checked Out</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <Th label="Guest" sortKey="guestName" requestSort={handleSort} sortConfig={sortConfig} />
              <th className="text-left p-3">Property</th>
              <Th label="Check-in" sortKey="checkIn" requestSort={handleSort} sortConfig={sortConfig} />
              <Th label="Check-out" sortKey="checkOut" requestSort={handleSort} sortConfig={sortConfig} />
              <Th label="Status" sortKey="status" requestSort={handleSort} sortConfig={sortConfig} />
              <Th label="Total" sortKey="totalAmount" requestSort={handleSort} sortConfig={sortConfig} />
              <Th label="Payment-Status" sortKey="paymentStatus" requestSort={handleSort} sortConfig={sortConfig} />
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((booking) => (
              <tr key={booking.id} className="border-b hover:bg-gray-50 text-left">
                <td className="p-3">
                  <div>
                    <div className="font-medium">{booking.guestName}</div>
                    <div className="text-xs text-gray-500">{booking.email}</div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    {booking.image && (
                      <img
                        src={booking.image}
                        alt={booking.property}
                        className="w-10 h-10 rounded object-cover"
                      />
                    )}
                    <div>
                      <div className="font-medium">{booking.property}</div>
                      <div className="text-xs text-gray-500">{booking.propertyAddress}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3">{new Date(booking.checkIn).toLocaleDateString()}</td>
                <td className="p-3">{new Date(booking.checkOut).toLocaleDateString()}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      booking.status === "confirmed"
                        ? "bg-blue-100 text-blue-800"
                        : booking.status === "checked_in"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "checked_out"
                        ? "bg-gray-100 text-gray-800"
                        : booking.status === "cancelled"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {booking.status.replace("_", " ")}
                  </span>
                </td>
                <td className="p-3">₦{booking.totalAmount.toLocaleString()}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      booking.paymentStatus === "paid"
                        ? "bg-green-100 text-green-800"
                        : booking.paymentStatus === "partial"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="p-3 flex items-center gap-2">
                  <button className="p-1 hover:bg-gray-100 rounded" onClick={()=>navigate(`/bookings/${booking.id}`)}>  
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded" onClick={()=>navigate(`/bookings/edit/${booking.id}`)}>
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {/* <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreHorizontal className="w-4 h-4" />
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedData.length === 0 && (
          <div className="text-center p-4 text-gray-500">No bookings found</div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded ${
                currentPage === i + 1 ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

// 📊 Small UI Components
const StatCard = ({
  label,
  value,
  icon,
}: {
  label: string
  value: number
  icon: React.ReactNode
}) => (
  <div className="bg-white p-4 rounded-lg shadow flex items-center gap-3">
    <div className="p-2 bg-gray-100 rounded">{icon}</div>
    <div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  </div>
)

const Th = ({
  label,
  sortKey,
  requestSort,
  sortConfig,
}: {
  label: string
  sortKey: keyof Booking
  requestSort: (key: keyof Booking) => void
  sortConfig: { key: keyof Booking; direction: "asc" | "desc" } | null
}) => (
  <th
    className="text-left p-3 cursor-pointer select-none"
    onClick={() => requestSort(sortKey)}
  >
    <div className="flex items-center gap-1">
      {label}
      {sortConfig?.key === sortKey &&
        (sortConfig.direction === "asc" ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        ))}
    </div>
  </th>
)
