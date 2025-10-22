import { useState, useEffect, useMemo } from "react"
import {
  Search,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
} from "lucide-react"
import { useProperties } from "@/hooks/useProperties"
import { useNavigate } from "react-router-dom"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import DeleteModal from "@/components/deleteModal"
import { useSidebar } from "@/context/sideBarContext"
type APIProperty = {
  id: string
  title: string
  description: string
  location: string
  price_per_night: number
  bedrooms: number
  bathrooms: number
  area: number
  images: string[]
  amenities: string[]
  host_id: string
  created_at: string
  updated_at: string
  max_guests: number
  utility_bill: string
  host: {
    id: string
    email: string
    full_name: string
  }
}

type SortConfig = {
  key: keyof APIProperty
  direction: "asc" | "desc"
} | null

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
)

// Stats Skeleton
const StatsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="bg-gray-100 p-4 rounded-lg border border-gray-200">
        <Skeleton className="h-4 w-24 mb-3" />
        <Skeleton className="h-8 w-32" />
      </div>
    ))}
  </div>
)

// Property Row Skeleton
const PropertyRowSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className="bg-white rounded-lg border border-gray-200 p-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-center">
          {/* Property Name */}
          <div>
            <Skeleton className="h-3 w-16 mb-2" />
            <Skeleton className="h-5 w-24 mb-1" />
            <Skeleton className="h-3 w-14" />
          </div>

          {/* Location */}
          <div>
            <Skeleton className="h-3 w-16 mb-2" />
            <Skeleton className="h-4 w-28" />
          </div>

          {/* Price */}
          <div>
            <Skeleton className="h-3 w-20 mb-2" />
            <Skeleton className="h-6 w-24" />
          </div>

          {/* Details */}
          <div>
            <Skeleton className="h-3 w-16 mb-2" />
            <Skeleton className="h-3 w-32 mb-2" />
            <Skeleton className="h-3 w-28" />
          </div>

          {/* Host */}
          <div>
            <Skeleton className="h-3 w-12 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>

          {/* Actions */}
          <div>
            <Skeleton className="h-3 w-16 mb-2" />
            <div className="flex items-center gap-2">
              {[...Array(4)].map((_, j) => (
                <Skeleton key={j} className="h-9 w-9 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
)

// Header Skeleton
const HeaderSkeleton = () => (
  <div className="p-6 space-y-6">
    {/* Title */}
    <div className="flex justify-between items-start">
      <div className="flex-1">
        <Skeleton className="h-9 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
      </div>
     
    </div>

    {/* Stats Grid */}
    <StatsSkeleton />

    {/* Search Bar */}
    <Skeleton className="h-10 w-full rounded-lg" />
  </div>
)

export default function PropertyPage() {
  const {isCollapsedDesktop}= useSidebar()
  const navigate = useNavigate()
  const { allProperty: propertiesData, deletePropertyMutation,error } = useProperties()
  const [data, setData] = useState<APIProperty[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const [selectedUser, setSelectedUser] = useState<{ id: string; name: string } | null>(null)
  const [selectedProperty, setSelectedProperty] = useState<APIProperty | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const handleDelete = ({ id, name }: { id: string; name: string }) => {
    setSelectedUser({ id, name })
  }

  const confirmDelete = async () => {
    if (selectedUser) {
      deletePropertyMutation.mutate(selectedUser.id, {
        onSuccess: () => setSelectedUser(null),
      })
    }
  }

  useEffect(() => {
    if (Array.isArray(propertiesData)) {
      setData(propertiesData)
      setIsLoading(false)
    } else if (Array.isArray(propertiesData?.data)) {
      setData(propertiesData.data)
      setIsLoading(false)
    }
  }, [propertiesData])

  const handleSort = (key: keyof APIProperty) => {
    let direction: "asc" | "desc" = "asc"
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  const sortedAndFilteredData = useMemo(() => {
    let filteredData = data

    if (searchTerm) {
      filteredData = data.filter(
        (property) =>
          property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          property.host.full_name.toLowerCase().includes(searchTerm.toLowerCase())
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
  }, [data, searchTerm, sortConfig])

  const stats = {
    total: data.length,
    avgPrice:
      data.length > 0
        ? Math.round(
            data.reduce((sum, p) => sum + p.price_per_night, 0) / data.length
          )
        : 0,
    totalValue: data.reduce((sum, p) => sum + p.price_per_night, 0),
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(price)

  const formatNumber = (num: number) => new Intl.NumberFormat("en-US").format(num)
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
     <div
  className={`flex justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}
>

        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-900 font-semibold">
            Error loading Page Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      {/* Header Section */}
      <div className="bg-white w-full border-b border-gray-200 shadow-sm sticky top-0 z-10">
        {isLoading ? (
          <HeaderSkeleton />
        ) : (
          <div className="p-6 space-y-6">
            {/* Title */}
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
                <p className="text-gray-600 mt-2">Manage your property portfolio</p>
              </div>
            
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 font-medium">Total Properties</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 font-medium">Avg. Price per Night</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{formatPrice(stats.avgPrice)}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-gray-600 font-medium">Total Value</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{formatPrice(stats.totalValue)}</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search properties by name, location, or host..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-1 overflow-auto w-full">
        <div className="bg-slate-50 p-6">
          {isLoading ? (
            <PropertyRowSkeleton />
          ) : sortedAndFilteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96">
              <p className="text-gray-500 text-lg font-medium">No properties found</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedAndFilteredData.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-lg border border-gray-200 hover:bg-gray-50 hover:shadow-md hover:border-1 hover:border-blue-400 transition-all p-6 cursor-pointer"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-center  ">
                    {/* Property Name */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Property</p>
                      <p className="font-medium text-gray-900">{p.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{p.images.length} photos</p>
                    </div>

                    {/* Location */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Location</p>
                      <p className="text-gray-700">{p.location}</p>
                    </div>

                    {/* Price */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Price/Night</p>
                      <p className="text-green-600 font-semibold text-lg">{formatPrice(p.price_per_night)}</p>
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Details</p>
                      <p className="text-xs bg-gray-100 px-2 py-1 rounded inline-block">
                        {p.bedrooms}bd • {p.bathrooms}ba
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatNumber(p.area)} sqft • {p.max_guests} guests
                      </p>
                    </div>

                    {/* Host */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Host</p>
                      <p className="text-gray-700">{p.host.full_name}</p>
                    </div>

                    {/* Actions */}
                    <div className="lg:col-span-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Actions</p>
                      <div className="flex items-center justify-start lg:justify-center gap-2">
                        <button
                          className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                          onClick={() => navigate(`/properties/${p.id}`)}
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-yellow-100 rounded-lg transition-colors text-yellow-600"
                          onClick={() => navigate(`/properties/edit/${p.id}`)}
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                          onClick={() => handleDelete({ id: p.id, name: p.title })}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          onClick={() => {
                            setSelectedProperty(p)
                            setIsModalOpen(true)
                          }}
                          title="More options"
                        >
                          <MoreHorizontal className="w-4 h-4 text-gray-600" />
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

      {/* Delete Modal */}
      <DeleteModal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        onConfirm={confirmDelete}
        userName={selectedUser?.name}
        isLoading={deletePropertyMutation.isPending}
        name="Property"
      />

      {/* Property Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">{selectedProperty?.title}</DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              Property ID: {selectedProperty?.id}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Utility Bill */}
            {selectedProperty?.utility_bill && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Utility Bill</h3>
                <img
                  src={selectedProperty.utility_bill}
                  alt={`${selectedProperty.title} Utility Bill`}
                  className="w-full h-64 object-cover rounded-lg border border-gray-200"
                />
              </div>
            )}

            {/* Property Images */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">{selectedProperty?.title}'s Pictures</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {selectedProperty?.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative w-full h-40 rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={img}
                      alt={`Property ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}