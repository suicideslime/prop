"use client"

import { useState, useEffect, useMemo } from "react"
import { ChevronUp, ChevronDown, Search, UserPlus, Edit, Trash2, MoreHorizontal, Shield, User } from "lucide-react"

// User type definition
export type User = {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "moderator"
  status: "active" | "inactive" | "pending"
  createdAt: string
  lastLogin?: string
}

type SortConfig = {
  key: keyof User
  direction: 'asc' | 'desc'
} | null

export default function UserPage() {
  const [data, setData] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<SortConfig>(null)

  useEffect(() => {
    // Sample data - replace with your API call
    setData([
      { 
        id: "1", 
        name: "John Doe", 
        email: "john@example.com", 
        role: "admin", 
        status: "active",
        createdAt: "2025-09-20",
        lastLogin: "2025-09-20"
      },
      { 
        id: "2", 
        name: "Jane Smith", 
        email: "jane@example.com", 
        role: "user", 
        status: "active",
        createdAt: "2025-09-19",
        lastLogin: "2025-09-19"
      },
      { 
        id: "3", 
        name: "Mike Johnson", 
        email: "mike@example.com", 
        role: "moderator", 
        status: "pending",
        createdAt: "2025-09-18"
      },
      { 
        id: "4", 
        name: "Sarah Wilson", 
        email: "sarah@example.com", 
        role: "user", 
        status: "inactive",
        createdAt: "2025-09-17",
        lastLogin: "2025-09-17"
      },
      { 
        id: "5", 
        name: "David Brown", 
        email: "david@example.com", 
        role: "admin", 
        status: "active",
        createdAt: "2025-09-16",
        lastLogin: "2025-09-20"
      },
    ])
  }, [])

  const handleSort = (key: keyof User) => {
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
      filteredData = data.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.status.toLowerCase().includes(searchTerm.toLowerCase())
      )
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
  }, [data, searchTerm, sortConfig])

  const stats = {
    total: data.length,
    active: data.filter(user => user.status === "active").length,
    pending: data.filter(user => user.status === "pending").length,
    admins: data.filter(user => user.role === "admin").length,
  }

  const getSortIcon = (columnKey: keyof User) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return null
    }
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
  }

  const getRoleStyles = (role: string) => {
    const styles = {
      admin: "bg-red-100 text-red-800 border-red-200",
      moderator: "bg-yellow-100 text-yellow-800 border-yellow-200",
      user: "bg-green-100 text-green-800 border-green-200"
    }
    return styles[role as keyof typeof styles]
  }

  const getStatusStyles = (status: string) => {
    const styles = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-gray-100 text-gray-800",
      pending: "bg-yellow-100 text-yellow-800"
    }
    return styles[status as keyof typeof styles]
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600 mt-1">Manage your application users</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <UserPlus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold">{stats.active}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Admins</p>
              <p className="text-2xl font-bold">{stats.admins}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search users..."
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  <button
                    className="flex items-center gap-1 hover:text-blue-600"
                    onClick={() => handleSort('name')}
                  >
                    Name
                    {getSortIcon('name')}
                  </button>
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  Email
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  Role
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  Status
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  <button
                    className="flex items-center gap-1 hover:text-blue-600"
                    onClick={() => handleSort('createdAt')}
                  >
                    Created
                    {getSortIcon('createdAt')}
                  </button>
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              ) : (
                sortedAndFilteredData.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-600">{user.email}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getRoleStyles(user.role)}`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyles(user.status)}`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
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

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              Showing {sortedAndFilteredData.length} of {data.length} users
            </span>
            <span>
              {sortedAndFilteredData.length > 0 && 
                `Page 1 of 1`
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}