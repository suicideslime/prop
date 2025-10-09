"use client"

import { useState, useMemo } from "react"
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
  XCircle,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
} from "lucide-react"
import {useBookings} from "@/hooks/useBookings"
import axios from "axios"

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

// Fetch bookings from backend


export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const {bookings:data,isLoading,isError}= useBookings()
  console.log(data)



  // Map backend → Booking type
  const mappedData: Booking[] = useMemo(() => {
    if (!data) return []
    return data.data.map((b: any) => {
      const nights =
        (new Date(b.check_out).getTime() - new Date(b.check_in).getTime()) /
        (1000 * 60 * 60 * 24)

      // map payment status
      let paymentStatus: Booking["paymentStatus"] = "pending"
      if (b.payment?.status === "successful") paymentStatus = "paid"
      else if (b.payment?.status === "partial") paymentStatus = "partial"
      else paymentStatus = "pending"

      // map booking status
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

  // Sorting + Filtering + Searching
  const sortedAndFilteredData = useMemo(() => {
    let filteredData = mappedData

    // search
    if (searchTerm) {
      filteredData = filteredData.filter(
        (booking) =>
          booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // status filter
    if (statusFilter !== "all") {
      filteredData = filteredData.filter((booking) => booking.status === statusFilter)
    }

    // sorting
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

  const handleSort = (key: keyof Booking) => {
    let direction: "asc" | "desc" = "asc"
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  if (isLoading) return <p>Loading bookings...</p>
  if (isError) return <p>Failed to load bookings.</p>

  return (
    <div className="p-4">
      {/* 🔍 Search + Filter */}
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-4 h-4" />
        <input
          type="text"
          placeholder="Search bookings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded p-2 flex-1"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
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

      {/* 📊 Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th onClick={() => handleSort("guestName")} className="cursor-pointer">
              Guest{" "}
              {sortConfig?.key === "guestName" &&
                (sortConfig.direction === "asc" ? (
                  <ChevronUp className="inline w-3 h-3" />
                ) : (
                  <ChevronDown className="inline w-3 h-3" />
                ))}
            </th>
            <th>Property</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Payment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedAndFilteredData.map((b) => (
            <tr key={b.id} className="border-t">
              <td>{b.guestName}</td>
              <td className="flex items-center gap-2">
                {b.image && <img src={b.image} alt={b.property} className="w-10 h-10 rounded" />}
                {b.property}
              </td>
              <td>{new Date(b.checkIn).toLocaleDateString()}</td>
              <td>{new Date(b.checkOut).toLocaleDateString()}</td>
              <td>{b.status}</td>
              <td>₦{b.totalAmount.toLocaleString()}</td>
              <td>₦{b.amountPaid.toLocaleString()}</td>
              <td>{b.paymentStatus}</td>
              <td className="flex gap-2">
                <Eye className="w-4 h-4 cursor-pointer" />
                <Edit className="w-4 h-4 cursor-pointer" />
                <Trash2 className="w-4 h-4 cursor-pointer text-red-500" />
                <MoreHorizontal className="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
