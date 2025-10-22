"use client";

import { useState, useMemo,useEffect } from "react";
import { usePayment } from "@/hooks/usePayment";
import { useNavigate } from "react-router-dom";
import {
  ChevronUp,
  ChevronDown,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  DollarSign,
  TrendingUp,
  XCircle,
  Eye,
  CreditCard,
  Calendar,
  MoreHorizontal,
  Download
} from "lucide-react";
import { useSidebar } from "@/context/sideBarContext";

// Backend Response Type
export type BackendPayment = {
  id: string;
  booking_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  status: string;
  payment_intent_id: string | null;
  payment_method_details: string | null;
  refund_amount: number | null;
  refund_reason: string | null;
  created_at: string;
  updated_at: string;
  reference: string;
  email: string;
  disbursed: boolean;
  recipientCode: string | null;
};

// UI Payment Type
export type Payment = {
  id: string;
  tenant: string;
  property: string;
  propertyAddress: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: "paid" | "pending" | "overdue" | "cancelled";
  type: "rent" | "deposit" | "utilities" | "maintenance" | "late_fee";
  paymentMethod?: "bank_transfer" | "credit_card" | "cash" | "check" | "paystack";
  transactionId?: string;
  createdAt: string;
  notes?: string;
};

type SortConfig = {
  key: keyof Payment;
  direction: "asc" | "desc";
} | null;

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Stats skeleton
const StatsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="bg-white p-4 rounded-lg border shadow-sm">
        <div className="flex items-center gap-2">
          <Skeleton className="w-8 h-8 rounded-lg" />
          <div className="flex-1 min-w-0">
            <Skeleton className="h-3 w-20 mb-2" />
            <Skeleton className="h-6 w-24" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// Payment card skeleton
const PaymentCardSkeleton = () => (
  <div className="bg-white rounded-lg border border-gray-200 p-6">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex-1">
        <Skeleton className="h-5 w-32 mb-2" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
    </div>
  </div>
);

// Payments list skeleton
const PaymentsListSkeleton = () => (
  <div className="space-y-4">
    {[...Array(8)].map((_, i) => (
      <PaymentCardSkeleton key={i} />
    ))}
  </div>
);

export default function PaymentsPage() {
  const navigate = useNavigate()
  const { allPayments, isLoading,error } = usePayment();
  const {isCollapsedDesktop} = useSidebar()
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("this_month");
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // Transform payments from context
  const transformedPayments = useMemo<Payment[]>(() => {
    if (!allPayments) return [];

    return allPayments.map((p: BackendPayment) => {
      let status: Payment["status"];

      switch (p.status?.toLowerCase()) {
        case "successful":
        case "completed":
        case "paid":
          status = "paid";
          break;
        case "pending":
        case "processing":
          status = "pending";
          break;
        case "abandoned":
        case "cancelled":
        case "failed":
        case "refunded":
          status = "cancelled";
          break;
        default:
          status = "overdue";
          break;
      }

      const effectiveAmount =
        p.refund_amount && p.refund_amount > 0
          ? Math.max(p.amount - p.refund_amount, 0)
          : p.amount;

      return {
        id: p.id,
        tenant: p.email || "Unknown User",
        property: "Property Booking",
        propertyAddress: "N/A",
        amount: effectiveAmount,
        dueDate: p.created_at,
        paidDate: status === "paid" ? p.updated_at : undefined,
        status,
        type: "rent",
        paymentMethod:
          (p.payment_method as
            | "bank_transfer"
            | "credit_card"
            | "cash"
            | "check"
            | "paystack") || undefined,
        transactionId: p.reference,
        createdAt: p.created_at,
        notes:
          p.disbursed && status === "paid"
            ? "Funds disbursed"
            : status === "cancelled"
            ? p.refund_reason
              ? `Refunded: ${p.refund_reason}`
              : "Payment cancelled"
            : "Pending disbursement",
      };
    });
  }, [allPayments]);

  // Stats computation
  const stats = useMemo(() => {
    const activePayments = transformedPayments.filter(
      (p) => p.status !== "cancelled"
    );

    const paidPayments = transformedPayments.filter((p) => p.status === "paid");
    const pendingPayments = transformedPayments.filter((p) => p.status === "pending");
    const overduePayments = transformedPayments.filter((p) => p.status === "overdue");

    const totalAmount = activePayments.reduce((sum, p) => sum + p.amount, 0);
    const paidAmount = paidPayments.reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
    const overdueAmount = overduePayments.reduce((sum, p) => sum + p.amount, 0);

    return {
      totalPayments: transformedPayments.length,
      totalAmount,
      paidAmount,
      pendingAmount,
      overdueAmount,
    };
  }, [transformedPayments]);

  // Handle sorting
  const handleSort = (key: keyof Payment) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Filtering + Sorting Logic
  const sortedAndFilteredData = useMemo(() => {
    let filteredData = [...transformedPayments];

    if (searchTerm) {
      filteredData = filteredData.filter(
        (payment) =>
          payment.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
          payment.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
          payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filteredData = filteredData.filter(
        (payment) => payment.status === statusFilter
      );
    }

    if (typeFilter !== "all") {
      filteredData = filteredData.filter(
        (payment) => payment.type === typeFilter
      );
    }

    if (sortConfig) {
      filteredData.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue!! < bValue!!) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue!! > bValue!!) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filteredData;
  }, [transformedPayments, searchTerm, sortConfig, statusFilter, typeFilter]);

  // Helper functions
  const getSortIcon = (key: keyof Payment) =>
    !sortConfig || sortConfig.key !== key ? null : sortConfig.direction === "asc" ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );

  const getStatusStyles = (status: string) => {
    const styles = {
      paid: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      overdue: "bg-red-100 text-red-800 border-red-200",
      cancelled: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return styles[status as keyof typeof styles];
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      paid: <CheckCircle className="w-4 h-4 text-green-600" />,
      pending: <Clock className="w-4 h-4 text-yellow-600" />,
      overdue: <AlertCircle className="w-4 h-4 text-red-600" />,
      cancelled: <XCircle className="w-4 h-4 text-gray-600" />,
    };
    return icons[status as keyof typeof icons];
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(price);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  function getTypeStyles(type: string) {
    const styles: Record<string, string> = {
      rent: "bg-blue-100 text-blue-800 border-blue-200",
      deposit: "bg-green-100 text-green-800 border-green-200",
      utilities: "bg-yellow-100 text-yellow-800 border-yellow-200",
      maintenance: "bg-purple-100 text-purple-800 border-purple-200",
      late_fee: "bg-red-100 text-red-800 border-red-200",
    };
    return styles[type] || "bg-gray-100 text-gray-800 border-gray-200";
  }

  function getPaymentMethodIcon(paymentMethod: string): import("react").ReactNode {
    switch (paymentMethod) {
      case "bank_transfer":
        return <DollarSign className="w-4 h-4 text-blue-600" />;
      case "credit_card":
        return <CreditCard className="w-4 h-4 text-indigo-600" />;
      case "cash":
        return <DollarSign className="w-4 h-4 text-green-600" />;
      case "check":
        return <CheckCircle className="w-4 h-4 text-gray-600" />;
      case "paystack":
        return <TrendingUp className="w-4 h-4 text-purple-600" />;
      default:
        return <DollarSign className="w-4 h-4 text-gray-400" />;
    }
  }
   if (error) {
              useEffect(()=>{
                  const timeout = setTimeout(()=>{
                       window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`
                  },10000)
                  return ()=>clearTimeout(timeout)
              },[navigate])
      return (
        <div className={`flex flex-col justify-center items-center min-h-screen p-4 overflow-x-hidden
    ${
      isCollapsedDesktop
        ? 'w-[170vh] sm:w-[120vh] md:w-[140vh] lg:w-[170vh] xl:w-[190vh] 2xl:w-[190vh] '
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[170vh] xl:w-[10vh] 2xl:w-[165vh]'
    }
  `}>
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <p className="text-red-900 font-semibold">Error loading Page Redirecting to login...</p>
            <p></p>
          </div>
        </div>
      );
    }

  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen p-4 overflow-x-hidden
    ${
      isCollapsedDesktop
        ? 'w-[170vh] sm:w-[120vh] md:w-[140vh] lg:w-[170vh] xl:w-[190vh] 2xl:w-[190vh] '
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      {/* Fixed Header */}
      <div className=" w- fit p-4 sm:p-6 bg-white border-b shadow-sm  sticky top-0 z-10">
        <div className="max-w-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Payments</h1>
              <p className="text-gray-600 mt-1">Track and manage all rental payments</p>
            </div>
          </div>

          {/* Stats Cards */}
          {isLoading ? (
            <StatsSkeleton />
          ) : (
            <div className=" w-full  sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh]  2xl:w-[165vh]  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              <div className="bg-white p-4 rounded-lg border shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ">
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
                      {Math.round((stats.paidAmount / stats.totalAmount) * 100) || 0}%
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
          )}
        </div>
      </div>

      {/* Fixed Filters */}
      <div className="w-full bg-white border-b shadow-sm flex-shrink-0 sticky top-24 z-10">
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

      {/* Content Section */}
      <div className="flex-1 overflow-auto w-full">
        <div className="bg-slate-50 p-6">
          {isLoading ? (
            <PaymentsListSkeleton />
          ) : sortedAndFilteredData.length === 0 ? (
            <div className="flex flex-col  items-center justify-center h-96">
              <DollarSign className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500 text-lg font-medium">No payments found</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedAndFilteredData.map((payment) => (
                <div
                  key={payment.id}
                  className="bg-white rounded-lg border-1 border-gray-200 hover:border-blue-400 hover:shadow-md transition-all p-6 cursor-pointer"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
                    {/* Tenant & Property Info */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Tenant & Property</p>
                      <p className="font-semibold text-gray-900">{payment.tenant}</p>
                      <p className="text-xs text-gray-600 mt-1">{payment.property}</p>
                      {payment.transactionId && (
                        <p className="text-xs text-gray-500 mt-1">Ref: {payment.transactionId}</p>
                      )}
                    </div>

                    {/* Type & Amount */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Type</p>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold inline-block ${getTypeStyles(payment.type)}`}>
                        {payment.type.replace('_', ' ').split(' ').map(word =>
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </span>
                      <p className="text-lg font-bold text-gray-900 mt-3">{formatPrice(payment.amount)}</p>
                    </div>

                    {/* Dates */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Dates</p>
                      <p className="text-sm font-medium text-gray-900">{formatDate(payment.dueDate)}</p>
                      {payment.paidDate && (
                        <p className="text-xs text-gray-600 mt-1">Paid: {formatDate(payment.paidDate)}</p>
                      )}
                    </div>

                    {/* Status & Payment Method */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Status</p>
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(payment.status)}
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border inline-block ${getStatusStyles(payment.status)}`}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </div>
                      {payment.paymentMethod && (
                        <div className="flex items-center gap-1 text-xs text-gray-600 mt-2">
                          {getPaymentMethodIcon(payment.paymentMethod)}
                          <span>{payment.paymentMethod.replace('_', ' ')}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Actions</p>
                      <div className="flex items-center justify-start lg:justify-center gap-2">
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="Download">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="More">
                          <MoreHorizontal className="w-4 h-4" />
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
    </div>
  );
}