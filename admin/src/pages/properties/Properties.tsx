
import React,{ useState, useEffect, useMemo } from "react"
import {
  ChevronUp,
  ChevronDown,
  Search,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Eye,
} from "lucide-react"
import { useSidebar } from "@/components/ui/sidebar"
import { useProperties } from "@/hooks/useProperties"
import { Outlet,useNavigate } from "react-router-dom"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

import DeleteModal from "@/components/deleteModal"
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

export default function PropertyPage() {
  const navigate = useNavigate()
  const { allProperty: propertiesData,deletePropertyMutation } = useProperties()
  const [data, setData] = useState<APIProperty[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"
   const [selectedUser,setSelectedUser ]= React.useState<{ id: string; name: string } | null>(null);
    const handleDelete = ({id,name}:{id:string,name:string})=>{
        setSelectedUser({id,name})
    }
    const confirmDelete = async () => {
      if (selectedUser) {
        deletePropertyMutation.mutate(selectedUser.id, {
          onSuccess: () => setSelectedUser(null),
        });
      } 
    }; 

  // Modal state
  const [selectedProperty, setSelectedProperty] = useState<APIProperty | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (Array.isArray(propertiesData)) {
      setData(propertiesData)
    } else if (Array.isArray(propertiesData?.data)) {
      setData(propertiesData.data)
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

  return (
    <div className="min-h-screen flex flex-col bg-gray-800">
      {/* Header */}
      <div className="w-full p-6 bg-white border-b shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
            <p className="text-gray-600 mt-1">Manage your property portfolio</p>
          </div>
          {/* <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Add Property
          </button> */}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <p className="text-sm text-gray-600">Total Properties</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <p className="text-sm text-gray-600">Avg. Price per Night</p>
            <p className="text-xl font-bold">{formatPrice(stats.avgPrice)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <p className="text-sm text-gray-600">Total Value</p>
            <p className="text-xl font-bold">{formatPrice(stats.totalValue)}</p>
          </div>
        </div>
      </div>

       <DeleteModal
              open={!!selectedUser}
              onClose={() => setSelectedUser(null)}
              onConfirm={confirmDelete}
              userName={selectedUser?.name}
              isLoading={deletePropertyMutation.isPending}
              name="Property"
            />
      {/* Table */}
      <div className="w-full bg-white mt-4">
        <div
          className={`overflow-x-auto ${
            isCollapsed ? "max-w-[72rem]" : "max-w-[59rem]"
          }`}
        >
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 text-left">Property</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-right">Price/Night</th>
                <th className="p-4 text-left">Details</th>
                <th className="p-4 text-left">Host</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No properties found
                  </td>
                </tr>
              ) : (
                sortedAndFilteredData.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      <p className="font-medium text-gray-900">{p.title}</p>
                      <p className="text-xs text-gray-500">
                        {p.images.length} photos
                      </p>
                    </td>
                    <td className="p-4">{p.location}</td>
                    <td className="p-4 text-right text-green-600 font-semibold">
                      {formatPrice(p.price_per_night)}
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {p.bedrooms}bd • {p.bathrooms}ba <br />
                      {formatNumber(p.area)} sqft • {p.max_guests} guests
                    </td>
                    <td className="p-4">{p.host.full_name}</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded" onClick={()=> navigate(`/properties/${p.id}`)}>
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded" onClick={()=> navigate(`/properties/edit/${p.id}`)}>
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded"onClick={()=>handleDelete({id:p.id,name:p.title})} >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>

                        {/* 3 dots → open modal */}
                        <button
                          className="p-1 hover:bg-gray-100 rounded"
                          onClick={() => {
                            setSelectedProperty(p)
                            setIsModalOpen(true)
                          }}
                        >
                          <MoreHorizontal className="w-4 h-4" />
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

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-fit">
          <DialogHeader>
            <DialogTitle>{selectedProperty?.title}</DialogTitle>
            <DialogDescription className="truncate">
              Utility Bill: {selectedProperty?.utility_bill? "" : "N/A"}
              {selectedProperty?.utility_bill && ( <div>
                   <img
                  src={selectedProperty?.utility_bill}
                  alt={` ${selectedProperty?.title} Utility Bill`}
                  className="w-48 h-48 object-cover rounded-lg"
                />
              </div>)}
             
            </DialogDescription>
          </DialogHeader>

          {/* Images */}
           <span className="font-bold">{selectedProperty?.title}'s Pictures</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-1">
           
            {selectedProperty?.images.map((img, idx) =>{
              console.log(img)
            return (
              <div
                key={idx}
                className="relative w-full h-40 rounded-lg overflow-hidden"
              >
                <img
                  src={img}
                  alt={`Property image ${idx + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            )})}
          </div>
        </DialogContent>
      </Dialog>
    </div>
       
  )
}
