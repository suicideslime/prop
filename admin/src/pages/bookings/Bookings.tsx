"use client"

import { useState, useMemo } from "react"
import {
  Search,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
} from "lucide-react"
import { useBookings } from "@/hooks/useBookings"
import { useNavigate } from "react-router-dom"
import DeleteModal from "@/components/deleteModal"
import { useSidebar } from "@/context/sideBarContext"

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

export default function BookingsPage() {
  const navigate = useNavigate()
  const {isCollapsedDesktop} = useSidebar()
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const { bookings: data, isLoading, isError, deleteBookingsMutation } = useBookings()
  const pageSize = 10
  const [selectedUser, setSelectedUser] = useState<{ id: string; name: string } | null>(null)

  const handleDelete = ({ id, name }: { id: string; name: string }) => {
    setSelectedUser({ id, name })
  }

  const confirmDelete = async () => {
    if (selectedUser) {
      deleteBookingsMutation.mutate(selectedUser.id, {
        onSuccess: () => setSelectedUser(null),
      })
    }
  }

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

  const stats = useMemo(
    () => ({
      total: mappedData.length,
      confirmed: mappedData.filter((b) => b.status === "confirmed").length,
      checkedIn: mappedData.filter((b) => b.status === "checked_in").length,
      pending: mappedData.filter((b) => b.status === "pending").length,
    }),
    [mappedData]
  )

  const sortedAndFilteredData = useMemo(() => {
    let filteredData = mappedData

    if (searchTerm) {
      filteredData = filteredData.filter(
        (booking) =>
          booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== "all") {
      filteredData = filteredData.filter((booking) => booking.status === statusFilter)
    }

    if (sortConfig) {
      filteredData = [...filteredData].sort((a, b) => {
        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]
        if (aValue!! < bValue!!) return sortConfig.direction === "asc" ? -1 : 1
        if (aValue!! > bValue!!) return sortConfig.direction === "asc" ? 1 : -1
        return 0
      })
    }

    return filteredData
  }, [mappedData, searchTerm, sortConfig, statusFilter])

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

  if (isLoading) return <div className="p-6 text-center text-gray-500">Loading bookings...</div>
  if (isError) return <div className="p-6 text-center text-red-500">Error loading bookings</div>

  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 shadow-sm w-full sticky top-0 z-10">
        <div className="p-6 space-y-6 w-full">
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
            <p className="text-gray-600 mt-2">Manage your property bookings</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Total Bookings" value={stats.total} icon={<Calendar />} />
            <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle />} />
            <StatCard label="Checked In" value={stats.checkedIn} icon={<Clock />} />
            <StatCard label="Pending" value={stats.pending} icon={<XCircle />} />
          </div>

          {/* Search & Filter */}
          <div className="flex w-full flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by guest, property, email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value)
                setCurrentPage(1)
              }}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-fit"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="checked_in">Checked In</option>
              <option value="checked_out">Checked Out</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1  overflow-auto w-full">
        <div className="bg-slate-50 p-6">
          {paginatedData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96">
              <p className="text-gray-500 text-lg font-medium">No bookings found</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedData.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-xl hover:border-blue-400 transition-all duration-300 cursor-pointer"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
                    {/* Guest Info */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Guest</p>
                      <p className="font-semibold text-gray-900">{booking.guestName}</p>
                      <p className="text-xs text-gray-600 mt-1">{booking.email}</p>
                    </div>

                    {/* Property Info */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Property</p>
                      <div className="flex items-center gap-2">
                        {booking.image && (
                          <img
                            src={booking.image}
                            alt={booking.property}
                            className="w-12 h-12 rounded object-cover flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 text-sm">{booking.property}</p>
                          <p className="text-xs text-gray-600 truncate">{booking.propertyAddress}</p>
                        </div>
                      </div>
                    </div>

                    {/* Dates */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Dates</p>
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-600">to {new Date(booking.checkOut).toLocaleDateString()}</p>
                      <p className="text-xs text-gray-500 mt-1">{booking.nights} nights</p>
                    </div>

                    {/* Status & Payment */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Status</p>
                      <div className="space-y-1">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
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
                          {booking.status.replace("_", " ").charAt(0).toUpperCase() + booking.status.replace("_", " ").slice(1)}
                        </span>
                        <p className="text-xs text-gray-600 block">
                          Payment:{" "}
                          <span
                            className={`font-semibold ${
                              booking.paymentStatus === "paid"
                                ? "text-green-700"
                                : booking.paymentStatus === "partial"
                                ? "text-yellow-700"
                                : "text-red-700"
                            }`}
                          >
                            {booking.paymentStatus}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Amount & Actions */}
                    <div className="flex flex-col">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Amount</p>
                      <p className="text-lg font-bold text-gray-900 mb-3">
                        ₦{booking.totalAmount.toLocaleString()}
                      </p>
                      <div className="flex gap-1">
                        <button
                          className="p-2 hover:bg-blue-100 rounded-lg transition-all text-blue-600 hover:scale-110"
                          onClick={() => navigate(`/bookings/${booking.id}`)}
                          title="View booking"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-amber-100 rounded-lg transition-all text-amber-600 hover:scale-110"
                          onClick={() => navigate(`/bookings/edit/${booking.id}`)}
                          title="Edit booking"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-red-100 rounded-lg transition-all text-red-600 hover:scale-110"
                          onClick={() => handleDelete({ id: booking.id, name: booking.guestName })}
                          title="Delete booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 p-4 bg-white border-t border-gray-200 flex-shrink-0 flex-wrap">
          <button
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            ← Previous
          </button>

          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const pageNum = currentPage > 3 ? currentPage - 2 + i : i + 1
            if (pageNum > totalPages) return null
            return (
              <button
                key={pageNum}
                className={`px-3 py-2 border rounded-lg transition-all font-medium text-sm ${
                  currentPage === pageNum
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-gray-300 hover:bg-gray-50"
                }`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            )
          })}

          <button
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          >
            Next →
          </button>
        </div>
      )}

      {/* Delete Modal */}
      <DeleteModal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        onConfirm={confirmDelete}
        userName={selectedUser?.name}
        isLoading={deleteBookingsMutation.isPending}
        name="Booking"
      />
    </div>
  )
}

const StatCard = ({
  label,
  value,
  icon,
}: {
  label: string
  value: number
  icon: React.ReactNode
}) => (
  <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center gap-3 hover:shadow-lg hover:border-blue-300 transition-all">
    <div className="p-3 bg-blue-50 rounded-lg text-blue-600">{icon}</div>
    <div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
  </div>
)