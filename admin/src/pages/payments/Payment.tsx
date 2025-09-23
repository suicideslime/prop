"use client"

import { useState, useEffect, useMemo } from "react"
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Plus, 
  Download, 
  Filter,
  Calendar,
  DollarSign,
  CreditCard,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  XCircle,
  Eye,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

// Payment type definition
export type Payment = {
  id: string
  tenant: string
  property: string
  propertyAddress: string
  amount: number
  dueDate: string
  paidDate?: string
  status: "paid" | "pending" | "overdue" | "cancelled"
  type: "rent" | "deposit" | "utilities" | "maintenance" | "late_fee"
  paymentMethod?: "bank_transfer" | "credit_card" | "cash" | "check"
  transactionId?: string
  createdAt: string
  notes?: string
}

type SortConfig = {
  key: keyof Payment
  direction: 'asc' | 'desc'
} | null

export default function PaymentsPage() {
  const [data, setData] = useState<Payment[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [dateRange, setDateRange] = useState<string>("this_month")

  useEffect(() => {
    // Sample data - replace with your API call
    setData([
      {
        id: "1",
        tenant: "John Smith",
        property: "Modern Downtown Apartment",
        propertyAddress: "123 Main St, New York, NY",
        amount: 2500,
        dueDate: "2025-09-01",
        paidDate: "2025-09-01",
        status: "paid",
        type: "rent",
        paymentMethod: "bank_transfer",
        transactionId: "TXN001234",
        createdAt: "2025-08-15"
      },
      {
        id: "2",
        tenant: "Sarah Johnson",
        property: "Luxury Family House",
        propertyAddress: "456 Oak Ave, Los Angeles, CA",
        amount: 4200,
        dueDate: "2025-09-01",
        paidDate: "2025-08-30",
        status: "paid",
        type: "rent",
        paymentMethod: "credit_card",
        transactionId: "TXN001235",
        createdAt: "2025-08-20"
      },
      {
        id: "3",
        tenant: "Mike Davis",
        property: "Cozy Studio Condo",
        propertyAddress: "321 Park Lane, Miami, FL",
        amount: 1800,
        dueDate: "2025-09-01",
        status: "pending",
        type: "rent",
        createdAt: "2025-08-25"
      },
      {
        id: "4",
        tenant: "Emily Chen",
        property: "Downtown Office Space",
        propertyAddress: "789 Business Blvd, Chicago, IL",
        amount: 5500,
        dueDate: "2025-08-15",
        status: "overdue",
        type: "rent",
        createdAt: "2025-08-01",
        notes: "Multiple follow-ups sent"
      },
      {
        id: "5",
        tenant: "Robert Wilson",
        property: "Suburban Family Home",
        propertyAddress: "555 Maple St, Austin, TX",
        amount: 500,
        dueDate: "2025-09-10",
        paidDate: "2025-09-10",
        status: "paid",
        type: "utilities",
        paymentMethod: "check",
        transactionId: "CHK9876",
        createdAt: "2025-09-05"
      },
      {
        id: "6",
        tenant: "Lisa Martinez",
        property: "City Center Loft",
        propertyAddress: "100 Urban Way, Seattle, WA",
        amount: 3000,
        dueDate: "2025-09-01",
        status: "cancelled",
        type: "deposit",
        createdAt: "2025-08-28",
        notes: "Lease cancelled before move-in"
      },
      {
        id: "7",
        tenant: "David Brown",
        property: "Garden Apartment",
        propertyAddress: "200 Green St, Portland, OR",
        amount: 150,
        dueDate: "2025-09-05",
        status: "overdue",
        type: "late_fee",
        createdAt: "2025-09-01"
      },
      {
        id: "8",
        tenant: "Amanda Taylor",
        property: "Riverside Condo",
        propertyAddress: "300 River Dr, Denver, CO",
        amount: 800,
        dueDate: "2025-09-15",
        paidDate: "2025-09-14",
        status: "paid",
        type: "maintenance",
        paymentMethod: "bank_transfer",
        transactionId: "TXN001240",
        createdAt: "2025-09-10"
      }
    ])
  }, [])

  const handleSort = (key: keyof Payment) => {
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
      filteredData = data.filter(payment =>
        payment.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filteredData = filteredData.filter(payment => payment.status === statusFilter)
    }

    // Filter by type
    if (typeFilter !== "all") {
      filteredData = filteredData.filter(payment => payment.type === typeFilter)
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
  }, [data, searchTerm, sortConfig, statusFilter, typeFilter])

  const stats = {
    totalPayments: data.length,
    totalAmount: data.reduce((sum, payment) => sum + payment.amount, 0),
    paidAmount: data.filter(p => p.status === 'paid').reduce((sum, payment) => sum + payment.amount, 0),
    pendingAmount: data.filter(p => p.status === 'pending').reduce((sum, payment) => sum + payment.amount, 0),
    overdueAmount: data.filter(p => p.status === 'overdue').reduce((sum, payment) => sum + payment.amount, 0),
    paidCount: data.filter(p => p.status === 'paid').length,
    pendingCount: data.filter(p => p.status === 'pending').length,
    overdueCount: data.filter(p => p.status === 'overdue').length
  }

  const getSortIcon = (columnKey: keyof Payment) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return null
    }
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
  }

  const getStatusStyles = (status: string) => {
    const styles = {
      paid: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      overdue: "bg-red-100 text-red-800 border-red-200",
      cancelled: "bg-gray-100 text-gray-800 border-gray-200"
    }
    return styles[status as keyof typeof styles]
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      paid: <CheckCircle className="w-4 h-4 text-green-600" />,
      pending: <Clock className="w-4 h-4 text-yellow-600" />,
      overdue: <AlertCircle className="w-4 h-4 text-red-600" />,
      cancelled: <XCircle className="w-4 h-4 text-gray-600" />
    }
    return icons[status as keyof typeof icons]
  }

  const getTypeStyles = (type: string) => {
    const styles = {
      rent: "bg-blue-100 text-blue-800",
      deposit: "bg-purple-100 text-purple-800",
      utilities: "bg-orange-100 text-orange-800",
      maintenance: "bg-indigo-100 text-indigo-800",
      late_fee: "bg-red-100 text-red-800"
    }
    return styles[type as keyof typeof styles]
  }

  const getPaymentMethodIcon = (method?: string) => {
    const icons = {
      bank_transfer: <ArrowUpRight className="w-3 h-3" />,
      credit_card: <CreditCard className="w-3 h-3" />,
      cash: <DollarSign className="w-3 h-3" />,
      check: <Calendar className="w-3 h-3" />
    }
    return method ? icons[method as keyof typeof icons] : null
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

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50">
      {/* Fixed Header */}
      <div className="w-full p-4 sm:p-6 bg-white border-b shadow-sm">
        <div className="max-w-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Payments</h1>
              <p className="text-gray-600 mt-1">Track and manage all rental payments</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Record Payment
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-xl font-bold">{formatPrice(stats.totalAmount)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Paid Amount</p>
                  <p className="text-xl font-bold text-green-600">{formatPrice(stats.paidAmount)}</p>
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
                  <p className="text-xl font-bold text-yellow-600">{formatPrice(stats.pendingAmount)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-xl font-bold text-red-600">{formatPrice(stats.overdueAmount)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Collection Rate</p>
                  <p className="text-xl font-bold">
                    {Math.round((stats.paidAmount / stats.totalAmount) * 100)}%
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-xl font-bold">{stats.totalPayments}</p>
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
                placeholder="Search payments, tenants, properties..."
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 lg:gap-4">
              {/* Date Range */}
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-shrink-0"
              >
                <option value="this_month">This Month</option>
                <option value="last_month">Last Month</option>
                <option value="this_quarter">This Quarter</option>
                <option value="this_year">This Year</option>
                <option value="all_time">All Time</option>
              </select>

              {/* Status Filter */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="overdue">Overdue</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Type Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-shrink-0"
              >
                <option value="all">All Types</option>
                <option value="rent">Rent</option>
                <option value="deposit">Deposit</option>
                <option value="utilities">Utilities</option>
                <option value="maintenance">Maintenance</option>
                <option value="late_fee">Late Fee</option>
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
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-64">
                  <button
                    className="flex items-center gap-1 hover:text-blue-600"
                    onClick={() => handleSort('tenant')}
                  >
                    Tenant & Property
                    {getSortIcon('tenant')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-24">
                  Type
                </th>
                <th className="p-4 text-right text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  <button
                    className="flex items-center gap-1 ml-auto hover:text-blue-600"
                    onClick={() => handleSort('amount')}
                  >
                    Amount
                    {getSortIcon('amount')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  <button
                    className="flex items-center gap-1 mx-auto hover:text-blue-600"
                    onClick={() => handleSort('dueDate')}
                  >
                    Due Date
                    {getSortIcon('dueDate')}
                  </button>
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  Status
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-40">
                  Payment Details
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
                    No payments found
                  </td>
                </tr>
              ) : (
                sortedAndFilteredData.map((payment) => (
                  <tr key={payment.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 whitespace-nowrap">
                      <div className="max-w-64">
                        <p className="font-medium text-gray-900 truncate">{payment.tenant}</p>
                        <p className="text-sm text-gray-600 truncate">{payment.property}</p>
                        <p className="text-xs text-gray-500 truncate">{payment.propertyAddress}</p>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeStyles(payment.type)}`}>
                        {payment.type.replace('_', ' ').split(' ').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-right">
                      <span className="font-semibold text-gray-900">
                        {formatPrice(payment.amount)}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className="text-sm text-gray-600">
                        {formatDate(payment.dueDate)}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(payment.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(payment.status)}`}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <div className="text-sm">
                        {payment.paidDate ? (
                          <div>
                            <span className="text-gray-600 block">Paid: {formatDate(payment.paidDate)}</span>
                            {payment.paymentMethod && (
                              <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-1">
                                {getPaymentMethodIcon(payment.paymentMethod)}
                                <span>{payment.paymentMethod.replace('_', ' ')}</span>
                              </div>
                            )}
                            {payment.transactionId && (
                              <span className="text-xs text-gray-400 block mt-1">
                                {payment.transactionId}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Download className="w-4 h-4 text-gray-600" />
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