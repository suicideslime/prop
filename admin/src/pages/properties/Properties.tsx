"use client"

import { useState, useEffect, useMemo } from "react"
import { ChevronUp, ChevronDown, Search, Plus, Edit, Trash2, MoreHorizontal, Home, MapPin, DollarSign, Calendar, Eye, Star, Filter } from "lucide-react"
import { useSidebar } from "@/components/ui/sidebar"

// Property type definition
export type Property = {
  id: string
  title: string
  address: string
  city: string
  state: string
  zipCode: string
  type: "apartment" | "house" | "condo" | "commercial" | "land"
  status: "available" | "rented" | "maintenance" | "sold"
  price: number
  bedrooms?: number
  bathrooms?: number
  sqft: number
  yearBuilt?: number
  owner: string
  createdAt: string
  lastUpdated: string
  images: number
  rating?: number
}

type SortConfig = {
  key: keyof Property
  direction: 'asc' | 'desc'
} | null

export default function PropertyPage() {
  const [data, setData] = useState<Property[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const {state} = useSidebar()
  const isCollapsed = state === 'collapsed'

  useEffect(() => {
    // Sample data - replace with your API call
    setData([
      {
        id: "1",
        title: "Modern Downtown Apartment",
        address: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        type: "apartment",
        status: "available",
        price: 2500,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        yearBuilt: 2018,
        owner: "John Smith",
        createdAt: "2025-09-15",
        lastUpdated: "2025-09-20",
        images: 12,
        rating: 4.8
      },
      {
        id: "2",
        title: "Luxury Family House",
        address: "456 Oak Avenue",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90210",
        type: "house",
        status: "rented",
        price: 4200,
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2800,
        yearBuilt: 2015,
        owner: "Jane Doe",
        createdAt: "2025-09-10",
        lastUpdated: "2025-09-18",
        images: 18,
        rating: 4.9
      },
      {
        id: "3",
        title: "Downtown Office Space",
        address: "789 Business Blvd",
        city: "Chicago",
        state: "IL",
        zipCode: "60601",
        type: "commercial",
        status: "available",
        price: 5500,
        sqft: 3500,
        yearBuilt: 2020,
        owner: "ABC Corp",
        createdAt: "2025-09-08",
        lastUpdated: "2025-09-19",
        images: 8,
        rating: 4.5
      },
      {
        id: "4",
        title: "Cozy Studio Condo",
        address: "321 Park Lane",
        city: "Miami",
        state: "FL",
        zipCode: "33101",
        type: "condo",
        status: "maintenance",
        price: 1800,
        bedrooms: 1,
        bathrooms: 1,
        sqft: 650,
        yearBuilt: 2019,
        owner: "Mike Johnson",
        createdAt: "2025-09-05",
        lastUpdated: "2025-09-17",
        images: 6,
        rating: 4.2
      },
      {
        id: "5",
        title: "Suburban Family Home",
        address: "555 Maple Street",
        city: "Austin",
        state: "TX",
        zipCode: "73301",
        type: "house",
        status: "sold",
        price: 3200,
        bedrooms: 3,
        bathrooms: 2,
        sqft: 2100,
        yearBuilt: 2016,
        owner: "Sarah Wilson",
        createdAt: "2025-09-01",
        lastUpdated: "2025-09-16",
        images: 15,
        rating: 4.6
      },
      {
        id: "6",
        title: "Prime Development Land",
        address: "1000 Industrial Way",
        city: "Phoenix",
        state: "AZ",
        zipCode: "85001",
        type: "land",
        status: "available",
        price: 150000,
        sqft: 50000,
        owner: "Development LLC",
        createdAt: "2025-08-28",
        lastUpdated: "2025-09-15",
        images: 4
      }
    ])
  }, [])

  const handleSort = (key: keyof Property) => {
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
      filteredData = data.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filteredData = filteredData.filter(property => property.status === statusFilter)
    }

    // Filter by type
    if (typeFilter !== "all") {
      filteredData = filteredData.filter(property => property.type === typeFilter)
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
    total: data.length,
    available: data.filter(property => property.status === "available").length,
    rented: data.filter(property => property.status === "rented").length,
    totalValue: data.reduce((sum, property) => sum + property.price, 0),
    avgPrice: Math.round(data.reduce((sum, property) => sum + property.price, 0) / data.length)
  }

  const getSortIcon = (columnKey: keyof Property) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return null
    }
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
  }

  const getStatusStyles = (status: string) => {
    const styles = {
      available: "bg-green-100 text-green-800 border-green-200",
      rented: "bg-blue-100 text-blue-800 border-blue-200",
      maintenance: "bg-yellow-100 text-yellow-800 border-yellow-200",
      sold: "bg-gray-100 text-gray-800 border-gray-200"
    }
    return styles[status as keyof typeof styles]
  }

  const getTypeStyles = (type: string) => {
    const styles = {
      apartment: "bg-purple-100 text-purple-800",
      house: "bg-blue-100 text-blue-800",
      condo: "bg-indigo-100 text-indigo-800",
      commercial: "bg-orange-100 text-orange-800",
      land: "bg-green-100 text-green-800"
    }
    return styles[type as keyof typeof styles]
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  return (
    <div className="min-h-screen  flex flex-col bg-gray-800">
      {/* Fixed Header */}
      <div className="w-full p-6 bg-white border-b shadow-sm">
        <div className="max-w-full">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
            <div className="min-w-0">
              <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
              <p className="text-gray-600 mt-1">Manage your property portfolio</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors flex-shrink-0">
              <Plus className="w-4 h-4" />
              Add Property
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Home className="w-4 h-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Properties</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Available</p>
                  <p className="text-2xl font-bold">{stats.available}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Rented</p>
                  <p className="text-2xl font-bold">{stats.rented}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-purple-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Avg. Price</p>
                  <p className="text-xl font-bold">{formatPrice(stats.avgPrice)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-600">Total Value</p>
                  <p className="text-xl font-bold">{formatPrice(stats.totalValue)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Filters */}
      <div className="w-full bg-white border-b shadow-sm">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search properties..."
              />
            </div>
            
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="rented">Rented</option>
                <option value="maintenance">Maintenance</option>
                <option value="sold">Sold</option>
              </select>
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-shrink-0"
            >
              <option value="all">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
          </div>
        </div>
      </div>

      {/* Scrollable Table Container */}
      <div className="w-full bg-white">
        <div className={`h-full overflow-x-auto ${isCollapsed ? 'max-w-[72rem]' : 'max-w-[59rem]'}`}>
          <table className="w-[16rem]">
            <thead className="sticky top-0 bg-gray-50 border-b z-10">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-80">
                  <button
                    className="flex items-center gap-1 hover:text-blue-600"
                    onClick={() => handleSort('title')}
                  >
                    Property
                    {getSortIcon('title')}
                  </button>
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-48">
                  Location
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-24">
                  Type
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-28">
                  Status
                </th>
                <th className="p-4 text-right text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  <button
                    className="flex items-center gap-1 ml-auto hover:text-blue-600"
                    onClick={() => handleSort('price')}
                  >
                    Price
                    {getSortIcon('price')}
                  </button>
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-40">
                  Details
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900 whitespace-nowrap min-w-32">
                  Owner
                </th>
                <th className="p-4 text-center text-sm font-semibold text-gray-900 whitespace-nowrap min-w-40">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    No properties found
                  </td>
                </tr>
              ) : (
                sortedAndFilteredData.map((property) => (
                  <tr key={property.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center gap-3 max-w-80">
                        {/* <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Home className="w-4 h-4 text-gray-500" />
                        </div> */}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{property.title}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>{property.images} photos</span>
                            {property.rating && (
                              <>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                  <span>{property.rating}</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <div className="min-w-0">
                          <span className="text-sm block truncate">
                            {property.city}, {property.state}
                          </span>
                          <p className="text-xs text-gray-500 truncate">{property.address}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeStyles(property.type)}`}>
                        {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(property.status)}`}>
                        {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 whitespace-nowrap text-right">
                      <div>
                        <span className="font-semibold text-green-600 block">
                          {formatPrice(property.price)}
                        </span>
                        {property.type !== 'land' && (
                          <span className="text-xs text-gray-500">
                            {formatPrice(Math.round(property.price / property.sqft))}/sqft
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">
                        {property.bedrooms && property.bathrooms ? (
                          <span className="block">{property.bedrooms}bd • {property.bathrooms}ba</span>
                        ) : null}
                        <span className="block">{formatNumber(property.sqft)} sqft</span>
                        {property.yearBuilt && (
                          <span className="text-xs text-gray-500 block">Built {property.yearBuilt}</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600 truncate block max-w-32">{property.owner}</span>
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